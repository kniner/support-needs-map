// Support needs map: app logic. The content and weights it uses are in data.js.
//
// Sections: helpers and saved state, scoring, building each part of the page, redrawing,
// handling clicks and typing, copying the summary, loading saved answers.
{
  // ===== Helpers and saved state =====

  // the "message you could send": n = support id, l = support level picked (H)
  const note = (n, l) =>
    `Hi. Things have been hard lately, and I need some support with ${ASK[n]}. ` +
    (l === 2
      ? "I don't have it in me to organize this right now. Could you take the lead, starting with who to contact and when?"
      : 'I can do part of it, but I could use a hand. Is there one piece you could take on with me?') +
    (n === 'soon' ? " I'd like to do this today if we can." : ' Could we talk this week?');
  const BG = B.flatMap(g => g.clues);
  const $ = i => document.getElementById(i),
    KEY = 'support-map-2',
    blank = () => ({
      rb: {},
      ez: {},
      tr: {},
      rs: {},
      keep: [],
      skip: [],
      k: [],
      a: [],
      o: [],
      man: 0,
      g: {},
      c: [],
      h: {},
      t: {},
      u: 0,
      f: ['', '', '', ''],
      d: [],
      x: [],
    });
  const ok = d =>
    d &&
    Array.isArray(d.a) &&
    d.a.every(x => A[x]) &&
    Array.isArray(d.c) &&
    d.c.every(x => Q[x]) &&
    d.g &&
    d.h &&
    d.t &&
    Array.isArray(d.f);
  let S = blank(),
    shown = 3; // how many cards are showing; "Show more" adds 3 at a time
  const grp = a => GP.findIndex(g => g.areas.includes(a)),
    ar = () => S.k.flatMap(g => GP[g].areas.filter(a => S.a.includes(a)));
  const inArea = id => ar().filter(a => A[a].clues.includes(id)),
    live = () => S.c.filter(id => BG.includes(id) || inArea(id).length);
  // ===== Scoring =====

  // starting order: category priority, how often it gets in the way, how many details were picked
  const auto = a =>
    (3 - S.k.indexOf(grp(a))) * 2 +
    ((S.g[a] ?? -1) + 1) * 1.5 +
    A[a].clues.filter(id => S.c.includes(id)).length * 0.5;
  // ties go to whichever symptom was picked first
  const sorted = () =>
    ar()
      .map(a => [a, auto(a), S.a.indexOf(a)])
      .sort((x, y) => y[1] - x[1] || x[2] - y[2])
      .map(x => x[0]);
  function ord() {
    const on = ar();
    if (!S.man) return sorted();
    const o = S.o.filter(a => on.includes(a));
    on.filter(a => !o.includes(a)).forEach(a => {
      const i = o.findIndex(b => auto(b) < auto(a));
      i < 0 ? o.push(a) : o.splice(i, 0, a);
    });
    return o;
  }
  // biggest impact counts most: 1.6 for the top symptom down to 0.8 for the last
  const mult = a => {
    const o = ord(),
      i = o.indexOf(a),
      n = o.length;
    return n > 1 ? 1.6 - (0.8 * i) / (n - 1) : 1.6;
  };
  // the map's left side: each area, its clues, then background
  function nodes() {
    const c = live(),
      seen = new Set(),
      o = [];
    const top = ord()[0];
    ord().forEach(a => {
      o.push({ k: 'a-' + a, t: A[a].name, l: A[a].links, m: mult(a), ar: 1, one: a === top });
      A[a].clues.forEach(id => {
        if (c.includes(id) && !seen.has(id)) {
          seen.add(id);
          o.push({
            k: id,
            t: Q[id].text,
            l: Q[id].links,
            m: Math.max(...inArea(id).map(mult)),
            one: inArea(id).includes(top),
          });
        }
      });
    });
    S.d.forEach(k => o.push({ k: 'd-' + k, t: D[k].text, l: D[k].links, m: 1.5, ar: 1 }));
    c.forEach(id => {
      if (!seen.has(id)) o.push({ k: id, t: Q[id].text, l: Q[id].links, m: 1 });
    });
    return o;
  }
  function rank() {
    const s = {};
    nodes().forEach(q =>
      Object.entries(q.l).forEach(([n, w]) => {
        (s[n] ??= { n, x: 0, raw: 0, by: [] }).x += w * q.m;
        s[n].raw += w;
        s[n].by.push(q.t);
        if (q.one) s[n].one = 1;
      }),
    );
    const r = Object.values(s);
    r.forEach(o => {
      // urgency depends only on which signals are present, never on how symptoms are ranked
      o.p = PIN.includes(o.n) && o.raw >= (o.n === 'rhythm' ? 3 : 2) ? 3 - PIN.indexOf(o.n) : 0;
      if (o.p) o.x = Math.max(o.x, o.raw);
      if (S.tr[o.n] === 2 && S.rs[o.n] === 0) o.x += 2;
      if (S.skip.includes(o.n)) o.x -= 3;
    });
    r.sort((a, b) => b.p - a.p || b.x - a.x);
    for (let i = r.length - 1; i >= 0; i--) if (S.keep.includes(r[i].n)) r.splice(i, 1);
    // the first-priority category always has a support in the top three, unless urgent ones fill it
    const f = r.findIndex(o => o.one && !S.skip.includes(o.n));
    if (f > 2 && !r[2].p) r.splice(2, 0, r.splice(f, 1)[0]);
    return r;
  }
  // ===== Building the page =====

  // a clue button
  const ck = id => {
    const on = S.c.includes(id);
    return `<button data-c="${id}" aria-pressed="${on}" class="${on ? 'on' : ''}">${Q[id].text}</button>`;
  };
  const shut = new Set();
  const tile = (at, k, t, i) =>
    `<button data-${at}="${k}" aria-pressed="${i >= 0}" class="${i >= 0 ? 'on' : ''}"><span>${t}</span><i>${i >= 0 ? i + 1 : ''}</i></button>`;
  function areas() {
    $('areas').innerHTML = GP.map((g, j) => {
      const i = S.k.indexOf(j);
      return `<button data-k="${j}" aria-pressed="${i >= 0}" class="${i >= 0 ? 'on' : ''}"><span>${g.name}<small>${g.areas.map((a, n) => (n ? A[a].name.charAt(0).toLowerCase() + A[a].name.slice(1) : A[a].name)).join('; ')}</small></span><i>${i >= 0 ? i + 1 : ''}</i></button>`;
    }).join('');
    $('picked').hidden = S.k.length < 2;
    $('order').innerHTML = S.k
      .map(
        (g, i) =>
          `<div><span>${i + 1}. ${GP[g].name}</span>${i ? `<button data-up="${i}" aria-label="Move ${GP[g].name} up to ${i}">Move up</button>` : ''}</div>`,
      )
      .join('');
    $('doing').innerHTML = Object.keys(D)
      .map(k => tile('d', k, D[k].text, S.d.indexOf(k)))
      .join('');
  }
  function fit() {
    $('hid').hidden = !danger();
    $('fitbox').hidden = !rank().length;
    $('fit').innerHTML = XG.map(
      g =>
        `<b>${g.question}</b><div class="row">${g.options
          .map(k => {
            const on = S.x.includes(k);
            return `<button data-x="${k}" aria-pressed="${on}" class="${on ? 'on' : ''}">${X[k].label}</button>`;
          })
          .join('')}</div>`,
    ).join('');
    const t = S.x.filter(k => X[k].tip);
    $('tips').hidden = !t.length;
    $('tl').innerHTML = t.map(k => `<li style="margin:6px 0">${X[k].tip}</li>`).join('');
  }
  // which roadblock list a support's card shows, if any
  const rbOf = n =>
    S.tr[n] === 2 && S.rs[n] === 0 ? STOP : S.rs[n] === 1 || S.rs[n] === 2 ? RB : null;
  function rbUI(n) {
    const L = rbOf(n);
    if (!L) return '';
    const on = (S.rb[n] || []).filter(k => L[k]);
    return `<div style="margin-top:16px;border-left:3px solid var(--line);padding-left:12px"><b style="margin:0 0 8px">${L === STOP ? 'What made you stop?' : 'What got in the way of doing it?'}</b><div class="row">${Object.keys(
      L,
    )
      .map(
        k =>
          `<button data-rb="${k}" data-n="${n}" aria-pressed="${on.includes(k)}" class="${on.includes(k) ? 'on' : ''}">${L[k].label}</button>`,
      )
      .join('')}</div>
 ${on.length ? `<ul style="margin:10px 0 0;padding-left:20px">${on.map(k => `<li class="soft" style="margin:4px 0">${typeof L[k].tip === 'function' ? L[k].tip(n, S) : L[k].tip}</li>`).join('')}</ul>` : ''}
 <label for="ez-${n}">What would make it easier?</label><textarea id="ez-${n}" data-ez="${n}" rows="2">${esc(S.ez[n] || '')}</textarea></div>`;
  }
  const medNote = n =>
    live().includes('medt') && CLIN.includes(n)
      ? `<p style="margin-top:10px;border-left:3px solid var(--rose);padding-left:10px">Medical care was part of what happened, so this may feel hard. You can bring someone, ask them to explain before they touch you, take breaks, and say what you need. A trauma-informed clinician is used to this.</p>`
      : '';
  function dailyMore() {
    const x = S.x,
      rb = S.rb.daily || [],
      w = { small: 0, off: 0, ppl: 0, low: 0 };
    if (rb.includes('start')) w.small += 3;
    if (rb.includes('keep')) w.small += 1;
    if (rb.includes('time')) w.off += 3;
    if (rb.includes('tired')) w.off += 2;
    if (rb.includes('ppl')) w.ppl -= 1;
    if (x.includes('nrg')) ((w.off += 2), (w.ppl += 1));
    if (x.includes('cost') || x.includes('ins')) ((w.low += 4), (w.off -= 2));
    if (x.includes('peer')) w.ppl += 2;
    if (x.includes('self')) w.small += 1;
    const o = Object.keys(DG).sort((a, b) => w[b] - w[a]);
    return `<details><summary>More ways to get help with the basics</summary><div style="padding-bottom:14px">${o.map(k => `<b style="margin:12px 0 4px">${DG[k].heading}</b><ul style="margin:0;padding-left:20px">${DG[k].ideas.map(t => `<li style="margin:4px 0">${t}</li>`).join('')}</ul>`).join('')}<p class="soft" style="margin-top:10px">What's available, and who qualifies, varies by state and county.</p></div></details>`;
  }
  const tip = n => (rbUI(n) ? tip0(n) + rbUI(n) : tip0(n));
  // what the answers to "Have you tried this?" and "How did it go?" lead to
  const tip0 = n => {
    const t = S.tr[n],
      s = S.rs[n],
      p = x => `<p class="soft" style="margin-top:8px">${x}</p>`;
    if (!t || s === undefined) return '';
    if (s === 2)
      return S.skip.includes(n)
        ? `<p class="soft" style="margin-top:8px">Moved down because it didn't help. Worth telling a clinician.</p><button data-un="${n}" style="margin-top:8px">Bring it back</button>`
        : `<p class="soft" style="margin-top:8px">Noted. That's useful to tell a clinician. This stays here until you choose to move on.</p><button data-skip="${n}" class="go" style="margin-top:8px">Show me the next option</button>`;
    if (t === 1 && s === 0)
      return (
        p('Good. Keep it going.') +
        `<button data-keep="${n}" class="go" style="margin-top:8px">Move to my keep-doing list</button>`
      );
    if (s === 1)
      return p(
        S.h[n] === 2
          ? 'Some help is a start. Keep it going alongside the next option.'
          : 'Some help is a start. If you want more, change how much support you want above, or keep it going alongside the next option.',
      );
    return p('Worth restarting. It counts for more on your list now.');
  };
  const esc = t => String(t).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  // someone has said they aren't safe now: named people may be the risk, so names stay off every support
  const danger = () => live().some(id => Q[id].links.now);
  // a support's steps, helpers and checks after barriers and preferences
  function suit(n) {
    const q = N[n],
      has = k => S.x.includes(k),
      u = URG.includes(n);
    let s = q.steps,
      w = [...q.helpers],
      c = [...q.check];
    const nm = S.f[0].trim();
    if (nm && !danger()) w.unshift('Someone you named: ' + esc(nm));
    if (has('nrg') && !u) s = s.slice(0, 1);
    if (has('talk') && THER.includes(n) && !w.some(t => /therap/.test(t)))
      w.unshift('A therapist who works with this often');
    else if (has('talk')) w.sort((a, b) => /therap/.test(b) - /therap/.test(a));
    if (has('peer') && !['now', 'soon'].includes(n))
      w.splice(u ? 1 : 0, 0, 'A peer group or a peer support specialist');
    if (has('med') && MED.includes(n))
      c.push("What medicine can and can't do for this, with a prescriber");
    if (has('nomed') && MED.includes(n))
      c.push('Options without medicine, and when medicine would be worth reconsidering');
    return { s, w, c, later: (S.h[n] === 0 && !u) || (has('self') && !u && S.h[n] === undefined) };
  }
  function detail() {
    document
      .querySelectorAll('#about details')
      .forEach(d => (d.open ? shut.delete(d.dataset.o) : shut.add(d.dataset.o)));
    $('dmsg').textContent = S.k.length
      ? 'Pick every one that applies.'
      : 'Symptoms for the categories you pick will show here.';
    $('detail').innerHTML = S.k
      .map(
        (g, i) =>
          `<div><h3>${i + 1}. ${GP[g].name}</h3><div class="row">${GP[g].areas
            .map(a => {
              const on = S.a.includes(a);
              return `<button data-s="${a}" aria-pressed="${on}" class="${on ? 'on' : ''}">${A[a].name}</button>`;
            })
            .join('')}</div></div>`,
      )
      .join('');
    $('aboutbox').hidden = !ar().length;
    $('about').innerHTML = ar()
      .map(
        a =>
          `<details class="one" data-o="${a}" ${shut.has(a) ? '' : 'open'}><summary>${A[a].name}</summary><div><b>How often does it get in the way?</b><div class="row">${GR.map((t, n) => `<button data-g="${n}" data-a="${a}" aria-pressed="${S.g[a] === n}" class="${S.g[a] === n ? 'on' : ''}">${t}</button>`).join('')}</div><b>What's it like?</b><div class="row">${A[a].clues.map(ck).join('')}</div></div></details>`,
      )
      .join('');
    $('back').innerHTML = B.map(
      g => `<div><b>${g.name}</b><div class="row">${g.clues.map(ck).join('')}</div></div>`,
    ).join('');
  }
  const ul = a => `<ul>${a.map(x => `<li>${x}</li>`).join('')}</ul>`,
    btn = (k, n, a, v) =>
      a
        .map(
          (t, i) =>
            `<button data-${k}="${i}" data-n="${n}" aria-pressed="${v === i}" class="${v === i ? 'on' : ''}">${t}</button>`,
        )
        .join('');
  function cards() {
    const r = rank();
    let l = r.slice(0, shown);
    if (hold) l = hold.map(n => r.find(o => o.n === n)).filter(Boolean);
    $('read').textContent = !r.length
      ? 'The supports most likely to help will show here once you pick something above.'
      : 'These fit your answers best right now. Start with one; adding detail above can change the order.';
    $('cards').innerHTML = l
      .map(o => {
        const n = N[o.n];
        const z = suit(o.n),
          lv = S.h[o.n] ?? 0,
          now = `<div><b>${lv === 2 ? 'What they could help you do' : S.x.includes('nrg') && z.s.length === 1 ? 'Just this one step' : 'You can start now'}</b>${ul(z.s)}</div>`,
          who = z.later
            ? `<details><summary>When you want company with it</summary><div style="padding-bottom:14px">${ul(z.w)}</div></details>`
            : `<div><b>${lv === 2 ? 'Who could take the lead' : 'Who could help'}</b>${ul(z.w)}</div>`,
          msg =
            S.h[o.n] === 0
              ? `<p class="soft" style="margin-top:10px">${URG.includes(o.n) ? 'This one is safer with someone involved, so the people who can help stay in view.' : 'Showing steps you can do alone first. Helpers are tucked away until you want them.'}</p>`
              : lv && ASK[o.n]
                ? `<div style="margin-top:14px"><b>A message you could send</b><p class="soft" style="margin:4px 0 10px">${note(o.n, lv)}</p><button data-m="${o.n}">Copy message</button> <span class="soft" role="status"></span></div>`
                : '';
        return `<article class="card" id="n-${o.n}"><header><h3>${n.name}</h3><p style="margin-top:6px">${n.meaning}</p><p class="soft" style="margin-top:4px">Because you chose: ${o.by.join('; ')}${S.tr[o.n] === 2 && S.rs[o.n] === 0 ? '; and it helped before' : ''}</p>${medNote(o.n)}</header>
 <div class="lvl"><b style="margin-bottom:8px">How much support do you want?</b><div class="row">${btn('h', o.n, H, S.h[o.n])}</div>${msg}</div>
 ${lv > 0 ? who + now : now + who}<div><b>Worth checking</b>${ul(z.c)}</div>${o.n === 'daily' ? dailyMore() : ''}
 <div>${n.alone ? `<b style="margin:0 0 8px">Have you tried this?</b><div class="row">${btn('tr', o.n, TR, S.tr[o.n] ?? 0)}</div>${S.tr[o.n] ? `<b style="margin:14px 0 8px">How ${S.tr[o.n] === 1 ? 'is it going' : 'did it go'}?</b><div class="row">${btn('rs', o.n, RS[S.tr[o.n] - 1], S.rs[o.n])}</div>${tip(o.n)}` : ''}` : ''}</div>
 <details><summary>Labels someone might use</summary><p class="soft">${n.labels}. You don't need one to start with support. A label can still help with insurance, work or school adjustments, and some treatments.</p></details></article>`;
      })
      .join('');
    $('keepbox').hidden = !S.keep.length;
    $('keepl').innerHTML = S.keep
      .map(
        n =>
          `<li style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:4px 0"><span>${N[n].name}</span><button data-back="${n}">Put it back</button></li>`,
      )
      .join('');
    $('more').hidden = r.length < 4;
    $('more').textContent =
      shown >= r.length ? 'Show only the top 3' : `Show ${Math.min(3, r.length - shown)} more`;
    $('copy').disabled = !r.length && !S.u;
  }
  function lines() {
    const m = $('map'),
      q = m.getBoundingClientRect(),
      v = m.querySelector('svg');
    v.setAttribute('viewBox', `0 0 ${q.width || 1} ${q.height || 1}`);
    const top = rank()
      .slice(0, 3)
      .map(r => r.n);
    let lo = '',
      hi = '';
    nodes().forEach(d => {
      const a = m.querySelector(`[data-k="${d.k}"]`)?.getBoundingClientRect();
      if (a)
        Object.entries(d.l).forEach(([n, w]) => {
          const b = m.querySelector(`#to [data-n="${n}"]`)?.getBoundingClientRect();
          if (!b) return;
          const x = a.right - q.left,
            y = a.top + a.height / 2 - q.top,
            X = b.left - q.left,
            Y = b.top + b.height / 2 - q.top,
            k = (x + X) / 2,
            t = top.includes(n),
            p = `<path d="M${x} ${y}C${k} ${y} ${k} ${Y} ${X} ${Y}" fill="none" stroke="${t ? '#eba9b4' : '#8d7396'}" stroke-width="${w * 1.6}" stroke-linecap="round" opacity="${t ? 0.9 : 0.55}"/>`;
          t ? (hi += p) : (lo += p);
        });
    });
    v.innerHTML = lo + hi;
  }
  function map() {
    const r = rank();
    $('ex').textContent = r.length
      ? 'What you told me is on the left, support is on the right. Thicker lines are stronger links, and your top three are brightest. Tap a support to go to it.'
      : 'Your map draws here as you answer.';
    $('from').innerHTML = nodes()
      .map(d => `<span data-k="${d.k}" class="${d.ar ? 'ar' : ''}">${d.t}</span>`)
      .join('');
    $('to').innerHTML = r
      .map(
        (o, i) => `<button data-n="${o.n}" class="${i < 3 ? '' : 'low'}">${N[o.n].name}</button>`,
      )
      .join('');
    lines();
  }
  // ===== Saving and redrawing =====

  let ready = false;
  function keep() {
    if (ready)
      try {
        localStorage.setItem(KEY, JSON.stringify(S));
      } catch (e) {}
  }
  const grip =
    '<svg viewBox="0 0 18 18" aria-hidden="true"><circle cx="6" cy="4" r="1.6"/><circle cx="12" cy="4" r="1.6"/><circle cx="6" cy="9" r="1.6"/><circle cx="12" cy="9" r="1.6"/><circle cx="6" cy="14" r="1.6"/><circle cx="12" cy="14" r="1.6"/></svg>';
  function rankList() {
    const o = ord();
    $('rankbox').hidden = o.length < 2;
    $('resort').hidden = !S.man;
    $('rmsg').textContent = S.man
      ? 'Your order. Drag to change it, or use the arrows.'
      : 'Sorted from your answers so far. Drag to put the biggest impact at the top.';
    $('rank').innerHTML = o
      .map(
        (a, i) =>
          `<li data-a="${a}"><span class="hd" aria-hidden="true">${grip}</span><span class="n">${i + 1}</span><span class="t">${A[a].name}<small>${GP[grp(a)].name}${S.g[a] !== undefined ? ' · ' + GR[S.g[a]].toLowerCase() : ''}</small></span><button data-mv="-1" aria-label="Move ${A[a].name} up" ${i ? '' : 'disabled'}>↑</button><button data-mv="1" aria-label="Move ${A[a].name} down" ${i < o.length - 1 ? '' : 'disabled'}>↓</button></li>`,
      )
      .join('');
  }
  function setOrder(o, a, t) {
    S.o = o;
    S.man = 1;
    out();
    $('rstat').textContent = t;
    if (a) foc(`#rank [data-a="${a}"] [data-mv="${o.indexOf(a) ? -1 : 1}"]`);
  }
  let hold = null;
  function out(k) {
    if (!k) hold = null;
    rankList();
    cards();
    fit();
    map();
    keep();
    const on = ar();
    $('head').hidden = !(live().includes('hurt2') || live().includes('cond'));
    $('birth').hidden = !(
      on.includes('peri') &&
      (on.includes('per') || on.includes('high') || S.c.includes('pconf'))
    );
  }
  function draw() {
    areas();
    detail();
    out();
    $('care').hidden = !S.u;
    $('unsafe').classList.toggle('on', !!S.u);
    $('unsafe').setAttribute('aria-pressed', !!S.u);
    [0, 1, 2, 3].forEach(i => {
      if ($('f' + i).value !== S.f[i]) $('f' + i).value = S.f[i];
    });
  }
  function say(t, u) {
    $('msg').textContent = t + ' ';
    if (u) {
      const b = document.createElement('button');
      b.textContent = 'Undo';
      b.onclick = () => {
        S = u;
        draw();
        say('Restored.');
      };
      $('msg').append(b);
    }
  }
  // ===== Clicks and typing =====

  const foc = s => document.querySelector(s)?.focus({ preventScroll: true });
  const three = (key, at, box, m) => e => {
    const b = e.target.closest('button');
    if (!b) return;
    const k = b.dataset[at];
    $(m).textContent = '';
    if (S[key].includes(k)) S[key] = S[key].filter(x => x !== k);
    else if (S[key].length > 2) {
      $(m).textContent = "You've picked three. Tap one to remove it first.";
      return;
    } else S[key] = [...S[key], k];
    areas();
    detail();
    out();
    foc(`#${box} [data-${at}="${k}"]`);
  };
  $('areas').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const g = +b.dataset.k;
    $('amsg').textContent = '';
    if (S.k.includes(g)) S.k = S.k.filter(x => x !== g);
    else if (S.k.length > 2) {
      $('amsg').textContent = "You've picked three. Tap one to remove it first.";
      return;
    } else S.k = [...S.k, g];
    areas();
    detail();
    out();
    foc(`#areas [data-k="${g}"]`);
  };
  $('order').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const i = +b.dataset.up,
      k = [...S.k];
    [k[i - 1], k[i]] = [k[i], k[i - 1]];
    S.k = k;
    areas();
    detail();
    out();
    foc(`#order [data-up="${i - 1 || 1}"]`);
  };
  $('doing').onclick = three('d', 'd', 'doing', 'fmsg');
  $('fit').onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const k = b.dataset.x;
    S.x = S.x.includes(k)
      ? S.x.filter(x => x !== k)
      : [
          ...S.x.filter(x => !((k === 'med' && x === 'nomed') || (k === 'nomed' && x === 'med'))),
          k,
        ];
    out();
    foc(`#fit [data-x="${k}"]`);
  };
  const pick = box => e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.s) {
      const a = b.dataset.s;
      S.a = S.a.includes(a) ? S.a.filter(x => x !== a) : [...S.a, a];
      detail();
      shut.delete(a);
      out();
      foc(`#detail [data-s="${a}"]`);
    } else if (b.dataset.g !== undefined) {
      const a = b.dataset.a,
        g = +b.dataset.g;
      S.g[a] === g ? delete S.g[a] : (S.g[a] = g);
      detail();
      out();
      foc(`#${box} [data-a="${a}"][data-g="${g}"]`);
    } else {
      const id = b.dataset.c;
      S.c = S.c.includes(id) ? S.c.filter(x => x !== id) : [...S.c, id];
      detail();
      out();
      foc(`#${box} [data-c="${id}"]`);
    }
  };
  $('rank').onclick = e => {
    const b = e.target.closest('[data-mv]');
    if (!b) return;
    const a = b.closest('li').dataset.a,
      o = ord(),
      i = o.indexOf(a),
      j = i + +b.dataset.mv;
    [o[i], o[j]] = [o[j], o[i]];
    setOrder(o, a, `${A[a].name} is now number ${j + 1}.`);
  };
  $('resort').onclick = () => {
    S.man = 0;
    S.o = [];
    out();
    $('rstat').textContent = 'Sorted again from your answers.';
  };
  // drag by the handle: the item follows the finger, a line shows where it will land
  let dr = null;
  $('rank').addEventListener('pointerdown', e => {
    const hd = e.target.closest('.hd');
    if (!hd) return;
    e.preventDefault();
    const li = hd.closest('li'),
      sib = [...$('rank').children].filter(x => x !== li);
    dr = {
      li,
      y: e.clientY,
      mid: sib.map(x => {
        const q = x.getBoundingClientRect();
        return [x, q.top + q.height / 2];
      }),
      to: null,
    };
    li.classList.add('lift');
    try {
      hd.setPointerCapture(e.pointerId);
    } catch (x) {}
  });
  addEventListener('pointermove', e => {
    if (!dr) return;
    dr.li.style.transform = `translateY(${e.clientY - dr.y}px)`;
    const at = dr.mid.find(m => e.clientY < m[1]);
    dr.to = at ? at[0] : 'end';
    dr.mid.forEach(m => m[0].classList.toggle('tgt', m[0] === dr.to));
    const last = dr.mid[dr.mid.length - 1];
    if (last) last[0].classList.toggle('end', dr.to === 'end');
  });
  const drop = () => {
    if (!dr) return;
    const { li, to } = dr;
    dr = null;
    li.classList.remove('lift');
    li.style.transform = '';
    document
      .querySelectorAll('#rank .tgt,#rank .end')
      .forEach(x => x.classList.remove('tgt', 'end'));
    if (!to) return;
    const a = li.dataset.a,
      o = ord().filter(x => x !== a),
      i = to === 'end' ? o.length : o.indexOf(to.dataset.a);
    o.splice(i, 0, a);
    if (o.join() !== ord().join()) setOrder(o, null, `${A[a].name} is now number ${i + 1}.`);
  };
  addEventListener('pointerup', drop);
  addEventListener('pointercancel', drop);
  $('detail').onclick = pick('detail');
  $('about').onclick = pick('about');
  $('back').onclick = pick('back');
  [0, 1, 2, 3].forEach(
    i =>
      ($('f' + i).oninput = () => {
        S.f[i] = $('f' + i).value;
        keep();
        if (!i) cards();
      }),
  );
  $('to').onclick = e => {
    const b = e.target.closest('button');
    if (b) {
      if (!$('n-' + b.dataset.n)) {
        // show enough cards, in steps of 3, to include this one
        hold = null;
        shown = Math.ceil((rank().findIndex(o => o.n === b.dataset.n) + 1) / 3) * 3;
        cards();
      }
      $('n-' + b.dataset.n).scrollIntoView({ block: 'start' });
    }
  };
  $('cards').onclick = async e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.keep) {
      S.keep = [...S.keep, b.dataset.keep];
      out();
      $('read').scrollIntoView({ block: 'start' });
      $('read').textContent = 'Added to your keep-doing list. Here are your next three.';
      return;
    }
    if (b.dataset.skip || b.dataset.un) {
      const n = b.dataset.skip || b.dataset.un;
      S.skip = b.dataset.skip ? [...S.skip, n] : S.skip.filter(x => x !== n);
      out();
      const q = $('n-' + n) || $('cards').querySelector('.card');
      $('read').scrollIntoView({ block: 'start' });
      $('read').textContent = b.dataset.skip
        ? 'Moved that one down. Here are your next three.'
        : 'Brought it back.';
      return;
    }
    if (b.dataset.m) {
      const s = b.nextElementSibling;
      try {
        await navigator.clipboard.writeText(note(b.dataset.m, S.h[b.dataset.m]));
        s.textContent = 'Copied.';
      } catch (x) {
        s.textContent = 'Copying was blocked. Press and hold the text instead.';
      }
      return;
    }
    const n = b.dataset.n;
    if (b.dataset.h !== undefined) {
      const h = +b.dataset.h;
      S.h[n] === h ? delete S.h[n] : (S.h[n] = h);
    } else if (b.dataset.rb !== undefined) {
      const l = S.rb[n] || [],
        k = b.dataset.rb;
      S.rb[n] = l.includes(k) ? l.filter(x => x !== k) : [...l, k];
    } else if (b.dataset.tr !== undefined) {
      S.tr[n] = +b.dataset.tr;
      if (!S.tr[n]) delete S.rs[n];
    } else S.rs[n] = +b.dataset.rs;
    if (S.rs[n] !== 2) S.skip = S.skip.filter(x => x !== n);
    const k = ['h', 'rb', 'tr', 'rs'].find(x => b.dataset[x] !== undefined),
      y = b.getBoundingClientRect().top,
      q = `[data-${k}="${b.dataset[k]}"]`;
    if (k !== 'h' && !hold)
      hold = [...document.querySelectorAll('#cards .card')].map(c => c.id.slice(2));
    out(1);
    const nb = document.querySelector(`#cards [data-n="${n}"]${q}`);
    if (nb) {
      nb.focus({ preventScroll: true });
      scrollBy({ top: nb.getBoundingClientRect().top - y, behavior: 'instant' });
    }
  };
  // in-page links: scroll there and open the section if it's folded
  document.addEventListener('click', e => {
    const a = e.target.closest('a[data-go]');
    if (!a) return;
    e.preventDefault();
    const t = $(a.dataset.go);
    if (t) {
      t.scrollIntoView({ block: 'start' });
      t.querySelector('button')?.focus({ preventScroll: true });
    }
  });
  $('cards').addEventListener('input', e => {
    const n = e.target.dataset.ez;
    if (n) {
      S.ez[n] = e.target.value;
      keep();
    }
  });
  $('keepl').onclick = e => {
    const b = e.target.closest('[data-back]');
    if (b) {
      S.keep = S.keep.filter(x => x !== b.dataset.back);
      out();
    }
  };
  $('unsafe').onclick = () => {
    S.u = S.u ? 0 : 1;
    draw();
  };
  $('more').onclick = () => {
    const n = rank().length;
    shown = shown >= n ? 3 : shown + 3;
    say(`Showing ${Math.min(shown, n)} of ${n}.`);
    hold = null;
    cards();
    map();
  };
  $('clear').onclick = () => {
    const u = structuredClone(S);
    S = blank();
    shown = 3;
    draw();
    say('Cleared.', u);
  };
  // ===== Copy summary =====

  $('copy').onclick = async () => {
    const t = [
      'Support needs map, ' + new Date().toLocaleDateString('en-US'),
      'Made with an informal self-reflection tool. Not a diagnosis or a validated assessment.',
      ...(S.u ? ['', 'SAFETY: having thoughts of self-harm or not wanting to be here.'] : []),
      ...(S.k.length ? ['', 'What feels hardest, biggest priority first:'] : []),
      ...S.k.flatMap((g, i) => [
        `${i + 1}. ${GP[g].name}`,
        ...GP[g].areas
          .filter(a => S.a.includes(a))
          .flatMap(a => [
            `   - ${A[a].name}${S.g[a] !== undefined ? ' (' + GR[S.g[a]].toLowerCase() + ')' : ''}`,
            ...A[a].clues.filter(id => S.c.includes(id)).map(id => '      - ' + Q[id].text),
          ]),
      ]),
      ...(S.f[2] ? ['', 'Also affecting me: ' + S.f[2]] : []),
      ...(S.d.length
        ? ['', 'Hardest to do: ' + S.d.map(k => D[k].text.toLowerCase()).join('; ')]
        : []),
      ...(BG.some(id => S.c.includes(id))
        ? ['', 'Background:', ...BG.filter(id => S.c.includes(id)).map(id => '- ' + Q[id].text)]
        : []),
      ...(S.f[0] ? ['', 'People I can lean on: ' + S.f[0]] : []),
      ...XG.flatMap(g => {
        const l = g.options.filter(k => S.x.includes(k));
        return l.length ? ['', g.question + ' ' + l.map(k => X[k].label).join('; ')] : [];
      }),
      ...(S.f[3] ? ['', 'Please respect: ' + S.f[3]] : []),
      ...(S.f[1] ? ['', 'Better would look like: ' + S.f[1]] : []),
      ...(ord().length
        ? ['', 'Symptoms, biggest impact first:', ...ord().map((a, i) => `${i + 1}. ${A[a].name}`)]
        : []),
      ...(() => {
        const all = Object.keys(S.tr).filter(n => S.tr[n] && N[n]),
          g = (t, f) => {
            const l = all.filter(f);
            return l.length
              ? [
                  '',
                  t,
                  ...l.flatMap(n => {
                    const L = rbOf(n),
                      k = L ? (S.rb[n] || []).filter(x => L[x]) : [];
                    return [
                      '- ' + N[n].name,
                      ...(k.length
                        ? [
                            '  ' +
                              (L === STOP ? 'Stopped because: ' : 'Hard because: ') +
                              k.map(x => L[x].label.toLowerCase()).join('; '),
                          ]
                        : []),
                      ...(L && S.ez[n]?.trim() ? ['  Easier if: ' + S.ez[n].trim()] : []),
                    ];
                  }),
                ]
              : [];
          };
        return [
          ...g(
            "What's working, keep doing:",
            n => S.keep.includes(n) || (S.tr[n] === 1 && S.rs[n] === 0),
          ),
          ...g('Helping some:', n => S.rs[n] === 1),
          ...g("Didn't help:", n => S.rs[n] === 2),
          ...g('Helped before, worth restarting:', n => S.tr[n] === 2 && S.rs[n] === 0),
        ];
      })(),
      '',
      'Support to start with:',
      ...rank()
        .slice(0, 3)
        .flatMap(o => [
          '- ' +
            N[o.n].name +
            (S.h[o.n] !== undefined ? ' (' + H[S.h[o.n]] + ')' : '') +
            (S.tr[o.n]
              ? ', ' +
                TR[S.tr[o.n]].toLowerCase() +
                (S.rs[o.n] !== undefined ? ': ' + RS[S.tr[o.n] - 1][S.rs[o.n]].toLowerCase() : '')
              : ''),
          '  Ask about: ' + suit(o.n).c.join('; '),
        ]),
      ...(rank().length > 3
        ? [
            '',
            'Also: ' +
              rank()
                .slice(3)
                .map(o => N[o.n].name)
                .join(', '),
          ]
        : []),
    ].join('\n');
    try {
      await navigator.clipboard.writeText(t);
      say('Copied.');
    } catch (e) {
      say('Copying was blocked by this browser.');
    }
  };
  // ===== Start up =====

  const ro = new ResizeObserver(lines);
  ro.observe($('map'));
  // the first version covered focus, exhaustion and low mood: carry those answers over
  function older() {
    const o = JSON.parse(localStorage.getItem('support-map-1'));
    if (!o || o.ex || !Array.isArray(o.c) || !o.c.length) return null;
    return {
      ...blank(),
      a: ['energy', 'focus', 'mood'],
      c: o.c.filter(x => Q[x]),
      h: o.h || {},
      t: o.t || {},
      u: o.u || 0,
    };
  }
  function start(d) {
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(KEY)) || older();
    } catch (e) {}
    S = ok(d) ? d : ok(s) ? s : blank();
    if (!Array.isArray(S.o)) S.o = [];
    if (!Array.isArray(S.skip)) S.skip = Object.keys(S.t).filter(n => S.t[n] === 2);
    if (!S.tr) {
      S.tr = {};
      S.rs = {};
      for (const n in S.t)
        if (S.t[n]) {
          S.tr[n] = 2;
          S.rs[n] = S.t[n] === 1 ? 0 : 2;
        }
    }
    if (!Array.isArray(S.keep)) S.keep = [];
    S.rb = S.rb || {};
    S.ez = S.ez || {};
    S.man = S.man ? 1 : 0;
    while (S.f.length < 4) S.f.push('');
    S.d = (S.d || []).filter(k => D[k]);
    if (!Array.isArray(S.k)) S.k = [...new Set(S.a.map(grp))].slice(0, 3);
    S.k = S.k.filter(g => GP[g]).slice(0, 3);
    S.x = (S.x || []).filter(k => X[k]);
    ready = true;
    draw();
  }
  draw();
  const K = window.claude?.hot;
  K?.snapshot?.(() => S);
  K?.ready ? K.ready(start) : start(K?.data);
}
