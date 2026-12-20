// Support needs map: content and weights.
//
// Everything a person reads and every link between their answers and the supports lives here,
// so it can be reviewed without reading the app code (app.js).
//
// Weights run 1 to 3: 3 = strong link, 1 = weak link. Ids (like `calm` or `insom`) tie the lists
// together; change the words freely, but renaming an id breaks saved answers.
//
// These use `var` so they are shared with app.js as plain globals.

// ===== Supports =====
// id: [name, what it means, start-now steps, who could help, worth checking,
//      labels someone might use, 1 = can be tried alone / 0 = needs someone else]
var N = {
  now: [
    "Safety from what's happening",
    'If harm is still going on, being safe comes before working on symptoms.',
    ["If you're in danger now, call 911", "Use a device the other person can't check"],
    [
      'National Domestic Violence Hotline: 1-800-799-7233, any time',
      'A trusted person who can keep a go-bag or a spare key',
    ],
    ['What a safety plan could look like for you'],
    'None needed',
    0,
  ],
  soon: [
    'A prompt clinical visit',
    'Something here is better looked at soon than tracked on your own.',
    [
      'Ask for the earliest appointment and say what is new',
      'Have someone stay with you if you feel unsure',
    ],
    [
      'A doctor, psychiatrist or urgent care',
      "988 by call or text, if you can't wait. Call 911 if anyone is in danger",
    ],
    [
      'Same-day care if this began after a birth, after days with little sleep, or came on suddenly',
      'Medicines, substances, infection and other physical causes',
    ],
    'Depends on the cause',
    0,
  ],
  rhythm: [
    'Steady rhythms and a careful history',
    'High-energy spells change which treatments are safe, so this comes early.',
    ['Keep sleep and wake times steady', 'Note the dates, length and effects of past spells'],
    ['A psychiatrist or other prescriber', 'Someone who saw those spells and can describe them'],
    ['Tell any prescriber about the spells before starting an antidepressant'],
    'Bipolar spectrum',
    0,
  ],
  eat: [
    'Specialist eating support',
    "Eating struggles deserve care early. It doesn't have to look or feel serious enough.",
    ['Tell one person you trust', "Book a visit and say it's about eating"],
    [
      'A doctor, plus a therapist or dietitian who specializes in eating',
      'National Alliance for Eating Disorders helpline',
    ],
    ['A physical checkup, even if you feel fine'],
    'Eating disorders',
    0,
  ],
  subs: [
    'Support around substances',
    'It may be doing a job for you. The aim is safer ground and other ways to get that job done.',
    [
      'Notice what it helps with, and when',
      "If you drink or take sedatives daily, don't stop suddenly; withdrawal can be dangerous",
    ],
    [
      'A doctor, for a safe plan and medicine options',
      'A peer group or counselor; SAMHSA helpline: 1-800-662-4357',
    ],
    ['Withdrawal risk', 'Mixing with your medicines'],
    'Substance use disorder',
    0,
  ],
  body: [
    'A medical check',
    'Something physical may be driving this, so effort alone may not fix it.',
    ['Write down when it is worst', 'List every medicine and supplement you take'],
    ['A primary care clinician', 'Someone to come along and take notes'],
    [
      'Thyroid test (TSH)',
      'Blood count, and ferritin for iron',
      'Other tests based on your history and exam',
    ],
    'Thyroid disease, iron deficiency, hormonal changes, chronic illness',
    0,
  ],
  review: [
    'A medicine review',
    'Something you take, or recently changed, could be adding to this.',
    ['List what changed, and when', "Don't stop a medicine on your own"],
    ['A pharmacist', 'The prescriber'],
    ['Side effects, interactions and timing'],
    'Medication side effects',
    0,
  ],
  sleep: [
    'Rest that restores',
    'Sleep may be too short, broken or poor quality, which pulls down everything else.',
    ['Keep the same wake time for two weeks', 'Protect a wind-down with no tasks in it'],
    ['Someone to take over a morning or evening duty', 'A clinician or sleep-focused therapist'],
    [
      'Sleep apnea risk questions, then a sleep study if they point that way',
      'Whether caffeine, alcohol or a medicine is affecting sleep',
    ],
    'Insomnia, sleep apnea',
    1,
  ],
  calm: [
    'Ways to quiet the alarm',
    'Your alarm system is going off more than it needs to. It can be retrained, gently.',
    [
      'Breathe out slower than you breathe in, for two minutes',
      'Pick one small avoided thing and take the easiest step',
    ],
    ['A therapist who uses CBT or exposure', 'Someone to go along the first time'],
    ['Thyroid and caffeine', 'How long it has lasted'],
    'Anxiety disorders, panic disorder',
    1,
  ],
  space: [
    'Room between thought and action',
    'Unwanted thoughts are common and are not wishes. Support helps you respond to them differently.',
    ['Name it: "that\'s a loop", without arguing', 'Wait a little before checking, if you can'],
    [
      'A therapist trained in exposure and response prevention (ERP)',
      'Family, who can learn how to support without reassuring',
    ],
    ['How much time it takes each day', 'Whether the thoughts feel unlike you'],
    'OCD and related conditions',
    1,
  ],
  safe: [
    'Safety and steadiness',
    'Your body may still be on guard. Calm and choice come before pushing through.',
    [
      'Notice which places and people feel safe',
      "Go at your own pace; you don't have to tell the story",
    ],
    ['A trauma-trained therapist', 'One trusted person who knows what helps'],
    ['How long it has lasted, and what sets it off'],
    'PTSD, adjustment disorder, dissociation',
    1,
  ],
  skills: [
    'Tools for big feelings',
    'Feelings arrive fast and strong. Skills give you a pause and a way back.',
    [
      'Agree on a pause signal with people close to you',
      'Name the feeling and its size out of ten',
    ],
    ['A DBT skills group or therapist', 'One person who can stay calm alongside you'],
    ['What tends to come right before', 'Sleep, hormones and pain, which can lower the threshold'],
    'Emotional dysregulation, some personality disorder labels',
    1,
  ],
  focus: [
    'Structure outside your head',
    'Holding it all in memory costs too much. The plan needs to live where you can see it.',
    ['Put one next step where you will see it', 'Work beside someone, in person or on a call'],
    [
      'A manager or teacher: written priorities, fewer interruptions',
      'An occupational therapist or coach',
    ],
    [
      'Signs going back to childhood, in more than one setting',
      'Sleep, mood and thyroid first, since they can look the same',
    ],
    'ADHD, executive function difficulties',
    1,
  ],
  env: [
    'Surroundings that fit you',
    'The setting may be asking too much of your senses or social energy. Change it before changing you.',
    ['Lower one input: noise, light or crowding', 'Plan quiet time after demanding events'],
    ['A manager or school, for adjustments', 'An occupational therapist'],
    ['Whether this has been there since childhood', 'Hearing, vision and migraine'],
    'Autism, sensory processing differences',
    1,
  ],
  load: [
    'A lighter load',
    'There may be more to carry than anyone could. The fix is less, not better coping.',
    ['Choose one thing to drop, delay or hand over', 'Book recovery time before the week fills up'],
    [
      'A partner or family member: own a whole task, not just help',
      'A manager or teacher: agree what can wait',
    ],
    ['Whether rest actually brings your energy back'],
    'Burnout, caregiver strain',
    1,
  ],
  help: [
    'Practical help',
    'Money, housing, work or legal strain is a cause in its own right.',
    ['Write down the one deadline that matters most', 'Call 211 in the US for local help'],
    ['A social worker or case manager', 'A benefits, housing or legal aid service'],
    ['What you qualify for, including at work or school'],
    'None needed',
    1,
  ],
  connect: [
    'More connection',
    'Carrying this alone can make everything heavier.',
    ['Send one low-effort message today', 'Do something ordinary near other people'],
    ['A friend with a standing date', 'A peer group for people in a similar spot'],
    ['Whether time with people lifts you or drains you'],
    'Loneliness, social anxiety, depression',
    1,
  ],
  grief: [
    'Space to grieve',
    'A loss or a big change needs room. There is no set schedule.',
    ['Set aside a small time and place for it', 'Tell someone what or who you miss'],
    ['A grief group or counselor', 'Someone who knew them, or knew that time'],
    ['Whether it is easing at all with time'],
    'Prolonged grief, adjustment disorder',
    1,
  ],
  daily: [
    'Hands-on daily help',
    'The basics are taking more than you have. Help with them is support, not failure.',
    [
      'Pick the one basic that matters most today and do the smallest version',
      'Sit down for it, or use the easy option',
    ],
    [
      'Someone to come by at a set time',
      'A home care, case management or occupational therapy service',
    ],
    ['What gets in the way: energy, pain, motivation or the number of steps'],
    'None needed',
    1,
  ],
  adj: [
    'Adjustments at work or school',
    'Changing how you work can help before anything else improves.',
    [
      'Write down the two parts of the day that go worst',
      'Ask for one specific change, for a trial period',
    ],
    [
      'A manager, HR, or a disability or student services office',
      'A clinician, if a letter is needed',
    ],
    ['Your rights to adjustments and leave. In the US, look up the ADA and FMLA'],
    "You may be asked for a clinician's note",
    1,
  ],
  peri: [
    'Care for pregnancy and after a birth',
    "This is common and treatable, and it isn't a sign you're a bad parent.",
    ['Tell one person exactly how it has been', 'Ask someone to cover one stretch of sleep'],
    [
      'National Maternal Mental Health Hotline: call or text 1-833-852-6262, any time',
      'Your OB, midwife or primary care clinician',
    ],
    [
      'A depression and anxiety screen',
      'Thyroid and iron',
      'Treatments that fit pregnancy or breastfeeding',
    ],
    'Perinatal depression or anxiety',
    0,
  ],
  urge: [
    'Distance from the urge',
    'Some habits are built to be hard to stop. Distance works better than willpower.',
    [
      'Add one barrier: a blocker, a limit, or handing over a card',
      'Note what you feel just before',
    ],
    [
      'A therapist who uses CBT for compulsive behaviors',
      'A peer group, or a gambling helpline if it applies',
    ],
    ['Whether it started after a new medicine', 'Whether it only happens in high-energy spells'],
    'Gambling disorder, compulsive behaviors',
    1,
  ],
  hab: [
    'Help with body habits or tics',
    "These aren't a lack of willpower. There are specific ways to work with them.",
    ['Notice when and where it happens most', 'Keep something in your hands at those times'],
    ['A therapist trained in habit reversal or CBIT', 'A doctor, for skin care or new movements'],
    ['When movements or sounds began, and any new medicine'],
    'Skin picking, hair pulling, tic disorders',
    1,
  ],
  close: [
    'Comfort with intimacy',
    "It's a normal health topic, even if no one has asked you.",
    [
      'Write down what changed, and when',
      'Take pressure off: agree on closeness without expectations',
    ],
    [
      'A primary care clinician or gynecologist or urologist',
      'A sex therapist, alone or with a partner',
    ],
    ['Medicine side effects, hormones, pain and mood'],
    'Sexual health conditions',
    1,
  ],
  comm: [
    'Communication that works for you',
    "Reading, writing or speaking may be taking extra effort that others don't see.",
    ['Use text-to-speech or dictation', 'Ask for key things in the form that suits you'],
    ['A speech-language pathologist', 'An adult learning or disability service'],
    ['Hearing and vision', 'Whether it is lifelong or new'],
    'Dyslexia, language or speech differences',
    1,
  ],
  mood: [
    'Small returns to what matters',
    'When interest drops, action often has to come before motivation.',
    ['Plan one small thing that used to feel good', 'Get outside in daylight, even briefly'],
    ['Someone to do it with you', 'A therapist who uses behavioral activation'],
    [
      'How much of the day it lasts, and for how many weeks',
      'Any past spells of unusually high energy',
    ],
    'Depression',
    1,
  ],
};
// ===== "What's it like?" clues =====
// id: [text the person picks, { support id: weight 1-3 }]
var Q = {
  lost: ["I've lost interest in things I enjoy", { mood: 3, connect: 1 }],
  most: ["It's there most of the day, nearly every day", { mood: 3 }],
  guilt: ['I feel guilty or worthless', { mood: 2, skills: 1 }],
  pull: ["I'm pulling away from people", { connect: 3, mood: 1 }],
  few: ["I need far less sleep and don't feel tired", { rhythm: 3 }],
  risk: ['I take risks or spend in ways unlike me', { rhythm: 3 }],
  notice: ['Other people have noticed', { rhythm: 2 }],
  hnow: ["It's happening right now", { soon: 3, rhythm: 1 }],
  worry: ["Worry that's hard to stop", { calm: 3 }],
  panic: ['Sudden rushes of intense fear', { calm: 3, body: 1 }],
  avoid: ['I avoid things because of it', { calm: 3 }],
  judge: ['I fear being judged or embarrassed', { calm: 2, connect: 1 }],
  over: ["It builds when I'm overloaded or tired", { load: 3, sleep: 1 }],
  fast: ['It comes fast and is hard to bring down', { skills: 3 }],
  unlike: ["It's new, or unlike me", { body: 2, review: 1 }],
  hurt: ["I'm worried I could hurt someone", { soon: 3 }],
  insom: ['Trouble falling or staying asleep', { sleep: 3 }],
  snore: ['Loud snoring, or waking up unrefreshed', { sleep: 3, body: 2 }],
  night: ['Nightmares', { safe: 2, sleep: 1 }],
  race: ['My mind races at night', { calm: 2, sleep: 1 }],
  iron: ['Heavy periods, restless legs, or winded by normal effort', { body: 3 }],
  cold: ['Often cold, dry skin, or weight change', { body: 3 }],
  crash: ['I crash after activity', { body: 3, load: 1 }],
  start: ['Hard to start, organize or finish things', { focus: 3 }],
  child: ["It's been this way since childhood", { focus: 3 }],
  worse: ['It got worse recently', { sleep: 1, body: 1, load: 1 }],
  sudden: ['It came on suddenly or is getting worse quickly', { soon: 3, body: 1 }],
  onot: ['Other people have noticed my memory', { body: 3 }],
  lose: ["I lose track when I'm stretched thin", { focus: 2, load: 1 }],
  guard: ["I'm often on guard or easily startled", { safe: 3, sleep: 1 }],
  remin: ['Unwanted memories or reminders', { safe: 3 }],
  steer: ['I steer around people or places', { safe: 2, calm: 1 }],
  still: ["It's still happening, or I'm not safe now", { now: 3 }],
  intr: ['Unwanted thoughts that scare or disgust me', { space: 3 }],
  check: ['I check, clean, count or repeat things', { space: 3 }],
  hour: ['It takes more than an hour a day', { space: 3 }],
  reas: ['I keep asking for reassurance', { space: 2, calm: 1 }],
  dstr: ["It happens when I'm stressed", { safe: 2, calm: 1 }],
  dsub: ['It happens after cannabis or something else I take', { subs: 2, review: 1 }],
  gaps: ['I lose stretches of time', { soon: 2, safe: 1 }],
  newp: ["It's new or happening more", { soon: 3 }],
  scary: ["It's frightening, or tells me to do things", { soon: 3 }],
  nosl: ["I've barely been sleeping", { soon: 2, sleep: 2 }],
  belief: ["It's comforting, or part of my beliefs or grief", { grief: 1, connect: 1 }],
  unexp: ['Symptoms no one has explained', { body: 3 }],
  pain: ['Ongoing pain or another health condition', { body: 3, load: 1 }],
  strs: ['It gets worse with stress', { calm: 2, load: 1 }],
  out: ['It feels out of my control', { eat: 3 }],
  think: ['It takes up a lot of my thoughts', { eat: 3 }],
  cope: ['I use food, or not eating, to cope', { eat: 3, skills: 1 }],
  appe: ['My appetite changed without me trying', { body: 2, mood: 1 }],
  more: ["It's more than I intend", { subs: 3 }],
  need: ['I use it to sleep, calm down or cope', { subs: 2, calm: 1 }],
  ill: ['I feel ill when I go without', { subs: 3, soon: 2 }],
  swing: ['My feelings shift fast and strongly', { skills: 3 }],
  left: ['I fear being left, or fight with people I love', { skills: 2, connect: 1 }],
  who: ["I'm unsure who I am or what I want", { skills: 2 }],
  noise: ['Noise, light or crowds overwhelm me', { env: 3 }],
  soc: ['Socializing is confusing or exhausting', { env: 2, connect: 1 }],
  rout: ['Changes to routine are very hard', { env: 2 }],
  early: ["I've felt different since childhood", { env: 2, focus: 1 }],
  loss: ['I lost someone or something important', { grief: 3 }],
  change: ['A big life change', { grief: 2, load: 1 }],
  stuck: ["It isn't easing with time", { grief: 2, mood: 1 }],
  room: ["I haven't had room to feel it", { grief: 1, load: 2 }],
  event: ['It began after something frightening or painful', { safe: 3 }],
  build: ['It crept up as demands grew', { load: 3 }],
  highs: ['Past spells of high energy on little sleep', { rhythm: 3 }],
  fam: ['Bipolar disorder or psychosis in my family', { rhythm: 1, review: 1 }],
  horm: ['Hormone shift: cycle, pregnancy, after a birth, perimenopause', { body: 2 }],
  cond: ['A health condition, head injury or infection', { body: 3 }],
  meds: ['New or changed medicine', { review: 3 }],
  use: ['More alcohol, cannabis or other substances', { subs: 2 }],
  carry: ['More to carry than I can finish', { load: 3, focus: 1 }],
  giver: ["I'm caring for other people", { load: 2 }],
  money: ['Money, housing, work or legal worries', { help: 3 }],
  alone: ['I feel alone with this', { connect: 3, mood: 1 }],
  unfair: ["I'm treated unfairly for who I am", { connect: 2, safe: 1 }],
  psad: ['I feel sad, anxious or numb most of the time', { peri: 3 }],
  pintr: ["Frightening thoughts about the baby that I don't want", { peri: 2, space: 2 }],
  pslp: ["I can't sleep even when I have the chance", { peri: 2, sleep: 1 }],
  pcut: ['I feel cut off from the baby', { peri: 2 }],
  ploss: ['I lost a pregnancy or a baby', { grief: 3, peri: 1 }],
  pconf: ['I feel confused, or wired with almost no sleep', { soon: 3 }],
  umore: ['It takes more time or money than I mean it to', { urge: 3 }],
  uhide: ['I hide it from people', { urge: 2, connect: 1 }],
  uesc: ['I do it to escape how I feel', { urge: 2, skills: 1 }],
  debt: ['It has caused money trouble', { help: 3, urge: 1 }],
  umed: ['It started after a new medicine', { review: 3 }],
  uhigh: ['It only happens when I have very high energy', { rhythm: 3 }],
  pick: ['I pick my skin or pull my hair', { hab: 3 }],
  tic: ["Sudden movements or sounds I can't fully control", { hab: 2, body: 2 }],
  sore: ['It causes sores, pain or injury', { body: 2, hab: 1 }],
  desire: ['My interest has dropped', { close: 2, mood: 1 }],
  sxp: ['Sex is painful', { body: 3, close: 1 }],
  smem: ['It brings up bad memories', { safe: 3 }],
  press: ['I feel pressured or unsafe', { now: 3 }],
  read: ['Reading or writing is hard', { comm: 3 }],
  words: ['Finding words or being understood is hard', { comm: 3 }],
  lchild: ["It's been hard since I was young", { comm: 2 }],
  lhide: ['I work hard to hide it', { comm: 1, connect: 1 }],
  hurt2: ['I was hurt, or hit my head', { body: 3, safe: 1 }],
  medt: ['It happened during medical care, like a hospital stay, surgery or birth', { safe: 3 }],
  pbody: [
    'My body still reacts: pain, tension, or flinching at touch or sounds',
    { safe: 2, body: 1 },
  ],
  rest: ['Real time off helps', { load: 2, sleep: 1 }],
  remind: ['Reminders or working beside someone help', { focus: 3 }],
  people: ['Being with people helps', { connect: 2, mood: 1 }],
  none: ['Nothing has helped yet', { body: 2, review: 1 }],
};
// ===== Symptom areas =====
// id: [name, { support id: weight } added just for picking the area, clue ids shown under it]
var A = {
  mood: ['Low mood', { mood: 1 }, ['lost', 'most', 'guilt', 'pull']],
  high: ['Unusually high energy', { rhythm: 3 }, ['few', 'risk', 'notice', 'hnow']],
  anx: ['Anxiety or panic', { calm: 1 }, ['worry', 'panic', 'avoid', 'judge']],
  ang: ['Anger or irritability', { skills: 1 }, ['over', 'fast', 'unlike', 'hurt']],
  sleep: ['Sleep', { sleep: 1 }, ['insom', 'snore', 'night', 'race']],
  energy: ['Exhaustion', { body: 1, load: 1 }, ['iron', 'cold', 'crash', 'snore', 'insom']],
  focus: ['Focus and follow-through', { focus: 1 }, ['start', 'child', 'worse']],
  mem: ['Memory', { body: 1 }, ['sudden', 'onot', 'lose']],
  trauma: ['Trauma', { safe: 1 }, ['guard', 'remin', 'steer', 'still', 'medt', 'hurt2', 'pbody']],
  loops: ['Repeating thoughts or actions', { space: 1 }, ['intr', 'check', 'hour', 'reas']],
  det: ['Feeling detached or unreal', { safe: 1 }, ['dstr', 'dsub', 'gaps']],
  per: ["Hearing or seeing things others don't", { soon: 3 }, ['newp', 'scary', 'nosl', 'belief']],
  body: ['Pain or body symptoms', { body: 1 }, ['unexp', 'pain', 'strs']],
  eat: ['Eating or body image', { eat: 3 }, ['out', 'think', 'cope', 'appe']],
  subs: ['Alcohol or substances', { subs: 1 }, ['more', 'need', 'ill']],
  self: ['Self and relationships', { skills: 1 }, ['swing', 'left', 'who']],
  peri: [
    'Pregnancy or after a birth',
    { peri: 2 },
    ['psad', 'pintr', 'pslp', 'pcut', 'ploss', 'pconf'],
  ],
  habit: [
    'Hard-to-stop habits, such as gambling or gaming',
    { urge: 1 },
    ['umore', 'uhide', 'uesc', 'debt', 'umed', 'uhigh'],
  ],
  bfrb: [
    'Skin picking, hair pulling or tics',
    { hab: 1 },
    ['pick', 'tic', 'sore', 'strs', 'sudden'],
  ],
  sex: ['Sex and intimacy', { close: 1 }, ['desire', 'sxp', 'umed', 'smem', 'press']],
  learn: [
    'Reading, speech or language',
    { comm: 1 },
    ['read', 'words', 'lchild', 'lhide', 'sudden'],
  ],
  sens: ['Senses and social energy', { env: 1 }, ['noise', 'soc', 'rout', 'early']],
  grief: ['Grief or big change', { grief: 2 }, ['loss', 'change', 'stuck', 'room']],
};
// ===== Background (optional) =====
// [group heading, clue ids from Q]
var B = [
  ['Timeline and family', ['event', 'build', 'highs', 'fam', 'guard']],
  ['Body and medicine', ['horm', 'cond', 'pain', 'meds', 'use']],
  ['Life right now', ['carry', 'giver', 'money', 'alone', 'unfair']],
  ['What has helped so far', ['rest', 'remind', 'people', 'none']],
];
// ===== "What feels hardest?" categories =====
// [category name, symptom area ids]. Order matters: the persona tests refer to categories by position.
var GP = [
  ['Mood and feelings', ['mood', 'anx', 'ang', 'high', 'grief']],
  ['Sleep, energy and body', ['sleep', 'energy', 'body', 'eat', 'peri']],
  ['Thinking and learning', ['focus', 'mem', 'learn']],
  ['Trauma and unusual experiences', ['trauma', 'det', 'per']],
  ['Habits and urges', ['loops', 'bfrb', 'subs', 'habit']],
  ['Self, senses and relationships', ['self', 'sens', 'sex']],
];
// ===== "What's hardest to do?" (daily life) =====
// id: [text, { support id: weight }]
var D = {
  care: ['Looking after myself', { daily: 3 }],
  home: ['Running a home or paying bills', { daily: 2, focus: 1, help: 1 }],
  work: ['Work or school', { adj: 3 }],
  out: ['Leaving the house or getting around', { daily: 1, calm: 1, body: 1 }],
  ppl: ['Getting along with people', { skills: 1, connect: 1 }],
  give: ['Parenting or caring for others', { load: 2, daily: 1 }],
  join: ['Joining in community, faith or fun', { connect: 2, mood: 1 }],
};
// ===== "Make it fit you" options =====
// id: [label, tip shown when picked (optional)]
var X = {
  cost: [
    'Cost',
    'Ask about sliding-scale fees. In the US, findahealthcenter.hrsa.gov lists clinics that charge by income.',
  ],
  ins: [
    'Insurance',
    'Call the number on your card and ask who has openings. With no insurance, 211 can point you to local options in the US.',
  ],
  trans: [
    'Getting there',
    'Ask for phone or video visits. In the US, Medicaid can cover rides to appointments.',
  ],
  time: [
    'Time for appointments',
    'Ask for early, evening or video visits, and whether follow-ups can be by message.',
  ],
  lang: [
    'Language',
    'Ask for an interpreter when you book. Many clinics and hospitals provide one free.',
  ],
  trust: [
    'Bad past experiences with care',
    'Bring someone with you, ask what gets written down, and remember you can say no or change provider.',
  ],
  nrg: [
    'No energy to set it up',
    'Ask someone to make one call or fill in one form for you. Each support below now shows one step only.',
  ],
  priv: [
    'No private space',
    'Try text or chat services, or take calls on a walk or in a parked car.',
  ],
  self: ['On my own first'],
  peer: ['People who have been through it'],
  talk: ['Talking with a therapist'],
  med: ['Medicine as an option'],
  nomed: ['Avoiding medicine if I can'],
  th: ['Therapy helped', "Tell a new therapist what helped last time, so you don't start over."],
  tn: [
    "Therapy didn't fit",
    "A different type of therapy or a different therapist can go very differently. Say what didn't work.",
  ],
  mh: ['Medicine helped', 'Write down the name, dose and dates for your prescriber.'],
  mn: [
    "Medicine didn't help or had side effects",
    "Write down the name, dose, how long you took it and what happened. Don't stop a current medicine on your own.",
  ],
};
// How the "Make it fit you" options are grouped: [question, option ids]
var XG = [
  [
    'What gets in the way of getting help?',
    ['cost', 'ins', 'trans', 'time', 'lang', 'trust', 'nrg', 'priv'],
  ],
  ['What kind of support appeals to you?', ['self', 'peer', 'talk', 'med', 'nomed']],
  ['What have you tried before?', ['th', 'tn', 'mh', 'mn']],
];
// ===== "Message you could send" =====
// support id: plain words finishing "I need some support with ..."
var ASK = {
  soon: 'getting seen by a doctor soon',
  rhythm: 'getting a careful checkup for my energy and sleep',
  eat: 'getting support with eating',
  subs: 'getting support around substances',
  body: 'getting a medical check',
  review: 'getting my medicines reviewed',
  sleep: 'getting better rest',
  calm: 'managing anxiety',
  space: 'handling thoughts that get stuck',
  safe: 'feeling steady and safe',
  skills: 'handling big feelings',
  focus: 'keeping track of everything',
  env: 'making my surroundings easier to be in',
  load: "cutting down what I'm carrying",
  help: 'sorting out some practical problems',
  connect: 'feeling less alone',
  grief: 'getting through a loss or big change',
  daily: 'keeping up with the basics',
  adj: 'asking for changes at work or school',
  peri: "getting care for how I've been feeling around the pregnancy or birth",
  urge: 'getting some distance from a habit',
  hab: 'managing a body habit or tic',
  close: 'getting advice on a personal health question',
  comm: 'reading, writing or speaking',
  mood: 'getting back to things I enjoy',
};
// ===== Groups of supports (safety rules live here) =====
// Urgent: never trimmed by "No energy", "On my own first" or "I can do this myself".
var URG = ['now', 'soon', 'rhythm', 'eat', 'subs', 'peri'];
// Pinned to the top from raw, unweighted signals, in this order. Ranking never moves them.
var PIN = ['now', 'soon', 'rhythm'];
// Get a medicine note when someone picks "Medicine" or "Not medicine" as a preference.
var MED = ['calm', 'space', 'safe', 'skills', 'focus', 'sleep', 'mood', 'grief', 'hab', 'urge'];
// Get "A therapist who ..." when someone prefers talking with a therapist.
var THER = [
  'calm',
  'space',
  'safe',
  'skills',
  'mood',
  'grief',
  'urge',
  'hab',
  'eat',
  'peri',
  'sleep',
];
// Involve a clinician: get the medical-trauma note when "It happened during medical care" is picked.
var CLIN = ['soon', 'body', 'review', 'rhythm', 'eat', 'subs', 'peri', 'close'];

// ===== Answer wording =====
// "How often does it get in the way?"
var GR = ['Some of the time', 'Much of the time', 'Nearly all the time'];
// "How much support do you want?"
var H = ['I can do this myself', 'I need a hand', 'I need someone to lead'];
// "Have you tried this?"
var TR = ['Not yet', 'Doing it now', 'Tried it before'];
// "How did it go?" for [doing it now, tried before]
var RS = [
  ['It helps', 'It helps some', "It doesn't help"],
  ['It helped', 'It helped some', "It didn't help"],
];
// Tried status shown in the copied summary
var T = ['Not tried', 'Helped', "Didn't help"];

// ===== Roadblocks =====
// "What got in the way of doing it?" id: [label, tip shown when picked].
// A tip can be a function of (support id, saved answers) when it depends on another answer.
var RB = {
  start: [
    'Hard to start',
    (n, S) =>
      'Shrink it to a two-minute version' +
      (S.h[n] === 0 ? ', or choose "I need a hand" above.' : '.'),
  ],
  keep: [
    'Hard to keep up',
    'Tie it to something you already do every day, like a meal or brushing your teeth.',
  ],
  time: [
    'Not enough time',
    'Look for a smaller version, or something to drop so it fits. "A lighter load" may help.',
  ],
  tired: [
    'Too tiring',
    'Worth checking your energy first. A medical check or better rest may need to come before this.',
  ],
  fit: ["Didn't fit my life", 'Change the when or where before giving up on the idea.'],
  ppl: [
    'Other people made it harder',
    'Say what you need from them, or find one person who will back you up.',
  ],
  unsure: [
    'Not sure I was doing it right',
    "Bring this one to a professional or a peer group, so someone can check how it's going.",
  ],
};
// "What made you stop?" (tried before and it helped) id: [label, tip]
var STOP = {
  well: [
    'I felt better and stopped',
    "That's common. Restarting before things slide too far can help.",
  ],
  busy: ['Life got busy', 'Pick a smaller version that fits how busy you are now.'],
  keep: RB.keep,
  ppl: RB.ppl,
  lost: [
    'I lost the support I had',
    'Look for one person or service that could fill that role again.',
  ],
};
// ===== More ways to get help with daily basics =====
// Shown on "Hands-on daily help", ordered by what this person said.
// id: [heading, ideas]
var DG = {
  small: [
    'Make the basics smaller',
    [
      'Good-enough versions: dry shampoo, paper plates, no-cook meals, a "clean enough" bar',
      "Keep supplies where they're used, like a basket by the couch",
      'Do it alongside someone on a video call ("body doubling")',
    ],
  ],
  off: [
    'Hand some of it off',
    [
      'Grocery delivery or pickup, prepared meals or meal kits',
      'Wash-and-fold laundry, or a cleaning service now and then',
      'Pharmacy delivery and automatic refills',
      'Automatic bill payments',
    ],
  ],
  ppl: [
    'Lean on people',
    [
      'A meal train, or a simple schedule of who helps when',
      'Swap tasks with a friend: you cook, they clean',
      'A faith community or mutual aid group',
    ],
  ],
  low: [
    'Free or low-cost help (US)',
    [
      'Call or text 211 for local help with food, rides and chores',
      'Meals on Wheels, mainly for older adults; some programs serve younger people with disabilities',
      'A Center for Independent Living, for people with disabilities of any age',
      'An Area Agency on Aging, for adults 60 and older and their caregivers',
      'Medicaid home care, a personal care aide for people who qualify',
      'SNAP, for help with food costs',
      'An occupational therapist, for easier ways to do daily tasks',
    ],
  ],
};
