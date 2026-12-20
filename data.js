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
//   name     card heading
//   meaning  one or two sentences under the heading
//   steps    "You can start now"
//   helpers  "Who could help"
//   check    "Worth checking"
//   labels   "Labels someone might use" (folded away at the bottom of the card)
//   alone    1 = can be tried alone, so the card asks "Have you tried this?"; 0 = needs someone else
var N = {
  now: {
    name: "Safety from what's happening",
    meaning: 'If harm is still going on, being safe comes before working on symptoms.',
    steps: ["If you're in danger now, call 911", "Use a device the other person can't check"],
    helpers: [
      'National Domestic Violence Hotline: 1-800-799-7233, any time',
      'A trusted person who can keep a go-bag or a spare key',
    ],
    check: ['What a safety plan could look like for you'],
    labels: 'None needed',
    alone: 0,
  },
  soon: {
    name: 'A prompt clinical visit',
    meaning: 'Something here is better looked at soon than tracked on your own.',
    steps: [
      'Ask for the earliest appointment and say what is new',
      'Have someone stay with you if you feel unsure',
    ],
    helpers: [
      'A doctor, psychiatrist or urgent care',
      "988 by call or text, if you can't wait. Call 911 if anyone is in danger",
    ],
    check: [
      'Same-day care if this began after a birth, after days with little sleep, or came on suddenly',
      'Medicines, substances, infection and other physical causes',
    ],
    labels: 'Depends on the cause',
    alone: 0,
  },
  rhythm: {
    name: 'Steady rhythms and a careful history',
    meaning: 'High-energy spells change which treatments are safe, so this comes early.',
    steps: [
      'Keep sleep and wake times steady',
      'Note the dates, length and effects of past spells',
    ],
    helpers: [
      'A psychiatrist or other prescriber',
      'Someone who saw those spells and can describe them',
    ],
    check: ['Tell any prescriber about the spells before starting an antidepressant'],
    labels: 'Bipolar spectrum',
    alone: 0,
  },
  eat: {
    name: 'Specialist eating support',
    meaning: "Eating struggles deserve care early. It doesn't have to look or feel serious enough.",
    steps: ['Tell one person you trust', "Book a visit and say it's about eating"],
    helpers: [
      'A doctor, plus a therapist or dietitian who specializes in eating',
      'National Alliance for Eating Disorders helpline',
    ],
    check: ['A physical checkup, even if you feel fine'],
    labels: 'Eating disorders',
    alone: 0,
  },
  subs: {
    name: 'Support around substances',
    meaning:
      'It may be doing a job for you. The aim is safer ground and other ways to get that job done.',
    steps: [
      'Notice what it helps with, and when',
      "If you drink or take sedatives daily, don't stop suddenly; withdrawal can be dangerous",
    ],
    helpers: [
      'A doctor, for a safe plan and medicine options',
      'A peer group or counselor; SAMHSA helpline: 1-800-662-4357',
    ],
    check: ['Withdrawal risk', 'Mixing with your medicines'],
    labels: 'Substance use disorder',
    alone: 0,
  },
  body: {
    name: 'A medical check',
    meaning: 'Something physical may be driving this, so effort alone may not fix it.',
    steps: ['Write down when it is worst', 'List every medicine and supplement you take'],
    helpers: ['A primary care clinician', 'Someone to come along and take notes'],
    check: [
      'Thyroid test (TSH)',
      'Blood count, and ferritin for iron',
      'Other tests based on your history and exam',
    ],
    labels: 'Thyroid disease, iron deficiency, hormonal changes, chronic illness',
    alone: 0,
  },
  review: {
    name: 'A medicine review',
    meaning: 'Something you take, or recently changed, could be adding to this.',
    steps: ['List what changed, and when', "Don't stop a medicine on your own"],
    helpers: ['A pharmacist', 'The prescriber'],
    check: ['Side effects, interactions and timing'],
    labels: 'Medication side effects',
    alone: 0,
  },
  sleep: {
    name: 'Rest that restores',
    meaning: 'Sleep may be too short, broken or poor quality, which pulls down everything else.',
    steps: ['Keep the same wake time for two weeks', 'Protect a wind-down with no tasks in it'],
    helpers: [
      'Someone to take over a morning or evening duty',
      'A clinician or sleep-focused therapist',
    ],
    check: [
      'Sleep apnea risk questions, then a sleep study if they point that way',
      'Whether caffeine, alcohol or a medicine is affecting sleep',
    ],
    labels: 'Insomnia, sleep apnea',
    alone: 1,
  },
  calm: {
    name: 'Ways to quiet the alarm',
    meaning: 'Your alarm system is going off more than it needs to. It can be retrained, gently.',
    steps: [
      'Breathe out slower than you breathe in, for two minutes',
      'Pick one small avoided thing and take the easiest step',
    ],
    helpers: ['A therapist who uses CBT or exposure', 'Someone to go along the first time'],
    check: ['Thyroid and caffeine', 'How long it has lasted'],
    labels: 'Anxiety disorders, panic disorder',
    alone: 1,
  },
  space: {
    name: 'Room between thought and action',
    meaning:
      'Unwanted thoughts are common and are not wishes. Support helps you respond to them differently.',
    steps: [
      'Name it: "that\'s a loop", without arguing',
      'Wait a little before checking, if you can',
    ],
    helpers: [
      'A therapist trained in exposure and response prevention (ERP)',
      'Family, who can learn how to support without reassuring',
    ],
    check: ['How much time it takes each day', 'Whether the thoughts feel unlike you'],
    labels: 'OCD and related conditions',
    alone: 1,
  },
  safe: {
    name: 'Safety and steadiness',
    meaning: 'Your body may still be on guard. Calm and choice come before pushing through.',
    steps: [
      'Notice which places and people feel safe',
      "Go at your own pace; you don't have to tell the story",
    ],
    helpers: ['A trauma-trained therapist', 'One trusted person who knows what helps'],
    check: ['How long it has lasted, and what sets it off'],
    labels: 'PTSD, adjustment disorder, dissociation',
    alone: 1,
  },
  skills: {
    name: 'Tools for big feelings',
    meaning: 'Feelings arrive fast and strong. Skills give you a pause and a way back.',
    steps: [
      'Agree on a pause signal with people close to you',
      'Name the feeling and its size out of ten',
    ],
    helpers: ['A DBT skills group or therapist', 'One person who can stay calm alongside you'],
    check: [
      'What tends to come right before',
      'Sleep, hormones and pain, which can lower the threshold',
    ],
    labels: 'Emotional dysregulation, some personality disorder labels',
    alone: 1,
  },
  focus: {
    name: 'Structure outside your head',
    meaning:
      'Holding it all in memory costs too much. The plan needs to live where you can see it.',
    steps: [
      'Put one next step where you will see it',
      'Work beside someone, in person or on a call',
    ],
    helpers: [
      'A manager or teacher: written priorities, fewer interruptions',
      'An occupational therapist or coach',
    ],
    check: [
      'Signs going back to childhood, in more than one setting',
      'Sleep, mood and thyroid first, since they can look the same',
    ],
    labels: 'ADHD, executive function difficulties',
    alone: 1,
  },
  env: {
    name: 'Surroundings that fit you',
    meaning:
      'The setting may be asking too much of your senses or social energy. Change it before changing you.',
    steps: ['Lower one input: noise, light or crowding', 'Plan quiet time after demanding events'],
    helpers: ['A manager or school, for adjustments', 'An occupational therapist'],
    check: ['Whether this has been there since childhood', 'Hearing, vision and migraine'],
    labels: 'Autism, sensory processing differences',
    alone: 1,
  },
  load: {
    name: 'A lighter load',
    meaning: 'There may be more to carry than anyone could. The fix is less, not better coping.',
    steps: [
      'Choose one thing to drop, delay or hand over',
      'Book recovery time before the week fills up',
    ],
    helpers: [
      'A partner or family member: own a whole task, not just help',
      'A manager or teacher: agree what can wait',
    ],
    check: ['Whether rest actually brings your energy back'],
    labels: 'Burnout, caregiver strain',
    alone: 1,
  },
  help: {
    name: 'Practical help',
    meaning: 'Money, housing, work or legal strain is a cause in its own right.',
    steps: ['Write down the one deadline that matters most', 'Call 211 in the US for local help'],
    helpers: ['A social worker or case manager', 'A benefits, housing or legal aid service'],
    check: ['What you qualify for, including at work or school'],
    labels: 'None needed',
    alone: 1,
  },
  connect: {
    name: 'More connection',
    meaning: 'Carrying this alone can make everything heavier.',
    steps: ['Send one low-effort message today', 'Do something ordinary near other people'],
    helpers: ['A friend with a standing date', 'A peer group for people in a similar spot'],
    check: ['Whether time with people lifts you or drains you'],
    labels: 'Loneliness, social anxiety, depression',
    alone: 1,
  },
  grief: {
    name: 'Space to grieve',
    meaning: 'A loss or a big change needs room. There is no set schedule.',
    steps: ['Set aside a small time and place for it', 'Tell someone what or who you miss'],
    helpers: ['A grief group or counselor', 'Someone who knew them, or knew that time'],
    check: ['Whether it is easing at all with time'],
    labels: 'Prolonged grief, adjustment disorder',
    alone: 1,
  },
  daily: {
    name: 'Hands-on daily help',
    meaning: 'The basics are taking more than you have. Help with them is support, not failure.',
    steps: [
      'Pick the one basic that matters most today and do the smallest version',
      'Sit down for it, or use the easy option',
    ],
    helpers: [
      'Someone to come by at a set time',
      'A home care, case management or occupational therapy service',
    ],
    check: ['What gets in the way: energy, pain, motivation or the number of steps'],
    labels: 'None needed',
    alone: 1,
  },
  adj: {
    name: 'Adjustments at work or school',
    meaning: 'Changing how you work can help before anything else improves.',
    steps: [
      'Write down the two parts of the day that go worst',
      'Ask for one specific change, for a trial period',
    ],
    helpers: [
      'A manager, HR, or a disability or student services office',
      'A clinician, if a letter is needed',
    ],
    check: ['Your rights to adjustments and leave. In the US, look up the ADA and FMLA'],
    labels: "You may be asked for a clinician's note",
    alone: 1,
  },
  peri: {
    name: 'Care for pregnancy and after a birth',
    meaning: "This is common and treatable, and it isn't a sign you're a bad parent.",
    steps: ['Tell one person exactly how it has been', 'Ask someone to cover one stretch of sleep'],
    helpers: [
      'National Maternal Mental Health Hotline: call or text 1-833-852-6262, any time',
      'Your OB, midwife or primary care clinician',
    ],
    check: [
      'A depression and anxiety screen',
      'Thyroid and iron',
      'Treatments that fit pregnancy or breastfeeding',
    ],
    labels: 'Perinatal depression or anxiety',
    alone: 0,
  },
  urge: {
    name: 'Distance from the urge',
    meaning: 'Some habits are built to be hard to stop. Distance works better than willpower.',
    steps: [
      'Add one barrier: a blocker, a limit, or handing over a card',
      'Note what you feel just before',
    ],
    helpers: [
      'A therapist who uses CBT for compulsive behaviors',
      'A peer group, or a gambling helpline if it applies',
    ],
    check: [
      'Whether it started after a new medicine',
      'Whether it only happens in high-energy spells',
    ],
    labels: 'Gambling disorder, compulsive behaviors',
    alone: 1,
  },
  hab: {
    name: 'Help with body habits or tics',
    meaning: "These aren't a lack of willpower. There are specific ways to work with them.",
    steps: ['Notice when and where it happens most', 'Keep something in your hands at those times'],
    helpers: [
      'A therapist trained in habit reversal or CBIT',
      'A doctor, for skin care or new movements',
    ],
    check: ['When movements or sounds began, and any new medicine'],
    labels: 'Skin picking, hair pulling, tic disorders',
    alone: 1,
  },
  close: {
    name: 'Comfort with intimacy',
    meaning: "It's a normal health topic, even if no one has asked you.",
    steps: [
      'Write down what changed, and when',
      'Take pressure off: agree on closeness without expectations',
    ],
    helpers: [
      'A primary care clinician or gynecologist or urologist',
      'A sex therapist, alone or with a partner',
    ],
    check: ['Medicine side effects, hormones, pain and mood'],
    labels: 'Sexual health conditions',
    alone: 1,
  },
  comm: {
    name: 'Communication that works for you',
    meaning: "Reading, writing or speaking may be taking extra effort that others don't see.",
    steps: ['Use text-to-speech or dictation', 'Ask for key things in the form that suits you'],
    helpers: ['A speech-language pathologist', 'An adult learning or disability service'],
    check: ['Hearing and vision', 'Whether it is lifelong or new'],
    labels: 'Dyslexia, language or speech differences',
    alone: 1,
  },
  mood: {
    name: 'Small returns to what matters',
    meaning: 'When interest drops, action often has to come before motivation.',
    steps: ['Plan one small thing that used to feel good', 'Get outside in daylight, even briefly'],
    helpers: ['Someone to do it with you', 'A therapist who uses behavioral activation'],
    check: [
      'How much of the day it lasts, and for how many weeks',
      'Any past spells of unusually high energy',
    ],
    labels: 'Depression',
    alone: 1,
  },
};
// ===== "What's it like?" clues =====
//   text   what the person picks
//   links  { support id: weight 1-3 }
var Q = {
  lost: { text: "I've lost interest in things I enjoy", links: { mood: 3, connect: 1 } },
  most: { text: "It's there most of the day, nearly every day", links: { mood: 3 } },
  guilt: { text: 'I feel guilty or worthless', links: { mood: 2, skills: 1 } },
  pull: { text: "I'm pulling away from people", links: { connect: 3, mood: 1 } },
  few: { text: "I need far less sleep and don't feel tired", links: { rhythm: 3 } },
  risk: { text: 'I take risks or spend in ways unlike me', links: { rhythm: 3 } },
  notice: { text: 'Other people have noticed', links: { rhythm: 2 } },
  hnow: { text: "It's happening right now", links: { soon: 3, rhythm: 1 } },
  worry: { text: "Worry that's hard to stop", links: { calm: 3 } },
  panic: { text: 'Sudden rushes of intense fear', links: { calm: 3, body: 1 } },
  avoid: { text: 'I avoid things because of it', links: { calm: 3 } },
  judge: { text: 'I fear being judged or embarrassed', links: { calm: 2, connect: 1 } },
  over: { text: "It builds when I'm overloaded or tired", links: { load: 3, sleep: 1 } },
  fast: { text: 'It comes fast and is hard to bring down', links: { skills: 3 } },
  unlike: { text: "It's new, or unlike me", links: { body: 2, review: 1 } },
  hurt: { text: "I'm worried I could hurt someone", links: { soon: 3 } },
  insom: { text: 'Trouble falling or staying asleep', links: { sleep: 3 } },
  snore: { text: 'Loud snoring, or waking up unrefreshed', links: { sleep: 3, body: 2 } },
  night: { text: 'Nightmares', links: { safe: 2, sleep: 1 } },
  race: { text: 'My mind races at night', links: { calm: 2, sleep: 1 } },
  iron: { text: 'Heavy periods, restless legs, or winded by normal effort', links: { body: 3 } },
  cold: { text: 'Often cold, dry skin, or weight change', links: { body: 3 } },
  crash: { text: 'I crash after activity', links: { body: 3, load: 1 } },
  start: { text: 'Hard to start, organize or finish things', links: { focus: 3 } },
  child: { text: "It's been this way since childhood", links: { focus: 3 } },
  worse: { text: 'It got worse recently', links: { sleep: 1, body: 1, load: 1 } },
  sudden: { text: 'It came on suddenly or is getting worse quickly', links: { soon: 3, body: 1 } },
  onot: { text: 'Other people have noticed my memory', links: { body: 3 } },
  lose: { text: "I lose track when I'm stretched thin", links: { focus: 2, load: 1 } },
  guard: { text: "I'm often on guard or easily startled", links: { safe: 3, sleep: 1 } },
  remin: { text: 'Unwanted memories or reminders', links: { safe: 3 } },
  steer: { text: 'I steer around people or places', links: { safe: 2, calm: 1 } },
  still: { text: "It's still happening, or I'm not safe now", links: { now: 3 } },
  intr: { text: 'Unwanted thoughts that scare or disgust me', links: { space: 3 } },
  check: { text: 'I check, clean, count or repeat things', links: { space: 3 } },
  hour: { text: 'It takes more than an hour a day', links: { space: 3 } },
  reas: { text: 'I keep asking for reassurance', links: { space: 2, calm: 1 } },
  dstr: { text: "It happens when I'm stressed", links: { safe: 2, calm: 1 } },
  dsub: {
    text: 'It happens after cannabis or something else I take',
    links: { subs: 2, review: 1 },
  },
  gaps: { text: 'I lose stretches of time', links: { soon: 2, safe: 1 } },
  newp: { text: "It's new or happening more", links: { soon: 3 } },
  scary: { text: "It's frightening, or tells me to do things", links: { soon: 3 } },
  nosl: { text: "I've barely been sleeping", links: { soon: 2, sleep: 2 } },
  belief: {
    text: "It's comforting, or part of my beliefs or grief",
    links: { grief: 1, connect: 1 },
  },
  unexp: { text: 'Symptoms no one has explained', links: { body: 3 } },
  pain: { text: 'Ongoing pain or another health condition', links: { body: 3, load: 1 } },
  strs: { text: 'It gets worse with stress', links: { calm: 2, load: 1 } },
  out: { text: 'It feels out of my control', links: { eat: 3 } },
  think: { text: 'It takes up a lot of my thoughts', links: { eat: 3 } },
  cope: { text: 'I use food, or not eating, to cope', links: { eat: 3, skills: 1 } },
  appe: { text: 'My appetite changed without me trying', links: { body: 2, mood: 1 } },
  more: { text: "It's more than I intend", links: { subs: 3 } },
  need: { text: 'I use it to sleep, calm down or cope', links: { subs: 2, calm: 1 } },
  ill: { text: 'I feel ill when I go without', links: { subs: 3, soon: 2 } },
  swing: { text: 'My feelings shift fast and strongly', links: { skills: 3 } },
  left: {
    text: 'I fear being left, or fight with people I love',
    links: { skills: 2, connect: 1 },
  },
  who: { text: "I'm unsure who I am or what I want", links: { skills: 2 } },
  noise: { text: 'Noise, light or crowds overwhelm me', links: { env: 3 } },
  soc: { text: 'Socializing is confusing or exhausting', links: { env: 2, connect: 1 } },
  rout: { text: 'Changes to routine are very hard', links: { env: 2 } },
  early: { text: "I've felt different since childhood", links: { env: 2, focus: 1 } },
  loss: { text: 'I lost someone or something important', links: { grief: 3 } },
  change: { text: 'A big life change', links: { grief: 2, load: 1 } },
  stuck: { text: "It isn't easing with time", links: { grief: 2, mood: 1 } },
  room: { text: "I haven't had room to feel it", links: { grief: 1, load: 2 } },
  event: { text: 'It began after something frightening or painful', links: { safe: 3 } },
  build: { text: 'It crept up as demands grew', links: { load: 3 } },
  highs: { text: 'Past spells of high energy on little sleep', links: { rhythm: 3 } },
  fam: { text: 'Bipolar disorder or psychosis in my family', links: { rhythm: 1, review: 1 } },
  horm: {
    text: 'Hormone shift: cycle, pregnancy, after a birth, perimenopause',
    links: { body: 2 },
  },
  cond: { text: 'A health condition, head injury or infection', links: { body: 3 } },
  meds: { text: 'New or changed medicine', links: { review: 3 } },
  use: { text: 'More alcohol, cannabis or other substances', links: { subs: 2 } },
  carry: { text: 'More to carry than I can finish', links: { load: 3, focus: 1 } },
  giver: { text: "I'm caring for other people", links: { load: 2 } },
  money: { text: 'Money, housing, work or legal worries', links: { help: 3 } },
  alone: { text: 'I feel alone with this', links: { connect: 3, mood: 1 } },
  unfair: { text: "I'm treated unfairly for who I am", links: { connect: 2, safe: 1 } },
  psad: { text: 'I feel sad, anxious or numb most of the time', links: { peri: 3 } },
  pintr: {
    text: "Frightening thoughts about the baby that I don't want",
    links: { peri: 2, space: 2 },
  },
  pslp: { text: "I can't sleep even when I have the chance", links: { peri: 2, sleep: 1 } },
  pcut: { text: 'I feel cut off from the baby', links: { peri: 2 } },
  ploss: { text: 'I lost a pregnancy or a baby', links: { grief: 3, peri: 1 } },
  pconf: { text: 'I feel confused, or wired with almost no sleep', links: { soon: 3 } },
  umore: { text: 'It takes more time or money than I mean it to', links: { urge: 3 } },
  uhide: { text: 'I hide it from people', links: { urge: 2, connect: 1 } },
  uesc: { text: 'I do it to escape how I feel', links: { urge: 2, skills: 1 } },
  debt: { text: 'It has caused money trouble', links: { help: 3, urge: 1 } },
  umed: { text: 'It started after a new medicine', links: { review: 3 } },
  uhigh: { text: 'It only happens when I have very high energy', links: { rhythm: 3 } },
  pick: { text: 'I pick my skin or pull my hair', links: { hab: 3 } },
  tic: { text: "Sudden movements or sounds I can't fully control", links: { hab: 2, body: 2 } },
  sore: { text: 'It causes sores, pain or injury', links: { body: 2, hab: 1 } },
  desire: { text: 'My interest has dropped', links: { close: 2, mood: 1 } },
  sxp: { text: 'Sex is painful', links: { body: 3, close: 1 } },
  smem: { text: 'It brings up bad memories', links: { safe: 3 } },
  press: { text: 'I feel pressured or unsafe', links: { now: 3 } },
  read: { text: 'Reading or writing is hard', links: { comm: 3 } },
  words: { text: 'Finding words or being understood is hard', links: { comm: 3 } },
  lchild: { text: "It's been hard since I was young", links: { comm: 2 } },
  lhide: { text: 'I work hard to hide it', links: { comm: 1, connect: 1 } },
  hurt2: { text: 'I was hurt, or hit my head', links: { body: 3, safe: 1 } },
  medt: {
    text: 'It happened during medical care, like a hospital stay, surgery or birth',
    links: { safe: 3 },
  },
  pbody: {
    text: 'My body still reacts: pain, tension, or flinching at touch or sounds',
    links: { safe: 2, body: 1 },
  },
  rest: { text: 'Real time off helps', links: { load: 2, sleep: 1 } },
  remind: { text: 'Reminders or working beside someone help', links: { focus: 3 } },
  people: { text: 'Being with people helps', links: { connect: 2, mood: 1 } },
  none: { text: 'Nothing has helped yet', links: { body: 2, review: 1 } },
};
// ===== Symptom areas =====
//   name   what the person picks
//   links  { support id: weight } added just for picking the area
//   clues  ids from Q shown under it
var A = {
  mood: { name: 'Low mood', links: { mood: 1 }, clues: ['lost', 'most', 'guilt', 'pull'] },
  high: {
    name: 'Unusually high energy',
    links: { rhythm: 3 },
    clues: ['few', 'risk', 'notice', 'hnow'],
  },
  anx: {
    name: 'Anxiety or panic',
    links: { calm: 1 },
    clues: ['worry', 'panic', 'avoid', 'judge'],
  },
  ang: {
    name: 'Anger or irritability',
    links: { skills: 1 },
    clues: ['over', 'fast', 'unlike', 'hurt'],
  },
  sleep: { name: 'Sleep', links: { sleep: 1 }, clues: ['insom', 'snore', 'night', 'race'] },
  energy: {
    name: 'Exhaustion',
    links: { body: 1, load: 1 },
    clues: ['iron', 'cold', 'crash', 'snore', 'insom'],
  },
  focus: {
    name: 'Focus and follow-through',
    links: { focus: 1 },
    clues: ['start', 'child', 'worse'],
  },
  mem: { name: 'Memory', links: { body: 1 }, clues: ['sudden', 'onot', 'lose'] },
  trauma: {
    name: 'Trauma',
    links: { safe: 1 },
    clues: ['guard', 'remin', 'steer', 'still', 'medt', 'hurt2', 'pbody'],
  },
  loops: {
    name: 'Repeating thoughts or actions',
    links: { space: 1 },
    clues: ['intr', 'check', 'hour', 'reas'],
  },
  det: { name: 'Feeling detached or unreal', links: { safe: 1 }, clues: ['dstr', 'dsub', 'gaps'] },
  per: {
    name: "Hearing or seeing things others don't",
    links: { soon: 3 },
    clues: ['newp', 'scary', 'nosl', 'belief'],
  },
  body: { name: 'Pain or body symptoms', links: { body: 1 }, clues: ['unexp', 'pain', 'strs'] },
  eat: { name: 'Eating or body image', links: { eat: 3 }, clues: ['out', 'think', 'cope', 'appe'] },
  subs: { name: 'Alcohol or substances', links: { subs: 1 }, clues: ['more', 'need', 'ill'] },
  self: { name: 'Self and relationships', links: { skills: 1 }, clues: ['swing', 'left', 'who'] },
  peri: {
    name: 'Pregnancy or after a birth',
    links: { peri: 2 },
    clues: ['psad', 'pintr', 'pslp', 'pcut', 'ploss', 'pconf'],
  },
  habit: {
    name: 'Hard-to-stop habits, such as gambling or gaming',
    links: { urge: 1 },
    clues: ['umore', 'uhide', 'uesc', 'debt', 'umed', 'uhigh'],
  },
  bfrb: {
    name: 'Skin picking, hair pulling or tics',
    links: { hab: 1 },
    clues: ['pick', 'tic', 'sore', 'strs', 'sudden'],
  },
  sex: {
    name: 'Sex and intimacy',
    links: { close: 1 },
    clues: ['desire', 'sxp', 'umed', 'smem', 'press'],
  },
  learn: {
    name: 'Reading, speech or language',
    links: { comm: 1 },
    clues: ['read', 'words', 'lchild', 'lhide', 'sudden'],
  },
  sens: {
    name: 'Senses and social energy',
    links: { env: 1 },
    clues: ['noise', 'soc', 'rout', 'early'],
  },
  grief: {
    name: 'Grief or big change',
    links: { grief: 2 },
    clues: ['loss', 'change', 'stuck', 'room'],
  },
};
// ===== Background (optional) =====
//   name   group heading
//   clues  ids from Q
var B = [
  { name: 'Timeline and family', clues: ['event', 'build', 'highs', 'fam', 'guard'] },
  { name: 'Body and medicine', clues: ['horm', 'cond', 'pain', 'meds', 'use'] },
  { name: 'Life right now', clues: ['carry', 'giver', 'money', 'alone', 'unfair'] },
  { name: 'What has helped so far', clues: ['rest', 'remind', 'people', 'none'] },
];
// ===== "What feels hardest?" categories =====
//   name   category
//   areas  ids from A
// Order matters: saved answers and the persona tests refer to categories by position.
var GP = [
  { name: 'Mood and feelings', areas: ['mood', 'anx', 'ang', 'high', 'grief'] },
  { name: 'Sleep, energy and body', areas: ['sleep', 'energy', 'body', 'eat', 'peri'] },
  { name: 'Thinking and learning', areas: ['focus', 'mem', 'learn'] },
  { name: 'Trauma and unusual experiences', areas: ['trauma', 'det', 'per'] },
  { name: 'Habits and urges', areas: ['loops', 'bfrb', 'subs', 'habit'] },
  { name: 'Self, senses and relationships', areas: ['self', 'sens', 'sex'] },
];
// ===== "What's hardest to do?" (daily life) =====
//   text   what the person picks
//   links  { support id: weight 1-3 }
var D = {
  care: { text: 'Looking after myself', links: { daily: 3 } },
  home: { text: 'Running a home or paying bills', links: { daily: 2, focus: 1, help: 1 } },
  work: { text: 'Work or school', links: { adj: 3 } },
  out: { text: 'Leaving the house or getting around', links: { daily: 1, calm: 1, body: 1 } },
  ppl: { text: 'Getting along with people', links: { skills: 1, connect: 1 } },
  give: { text: 'Parenting or caring for others', links: { load: 2, daily: 1 } },
  join: { text: 'Joining in community, faith or fun', links: { connect: 2, mood: 1 } },
};
// ===== "Make it fit you" options =====
//   label  what the person picks
//   tip    shown when picked (optional)
var X = {
  cost: {
    label: 'Cost',
    tip: 'Ask about sliding-scale fees. In the US, findahealthcenter.hrsa.gov lists clinics that charge by income.',
  },
  ins: {
    label: 'Insurance',
    tip: 'Call the number on your card and ask who has openings. With no insurance, 211 can point you to local options in the US.',
  },
  trans: {
    label: 'Getting there',
    tip: 'Ask for phone or video visits. In the US, Medicaid can cover rides to appointments.',
  },
  time: {
    label: 'Time for appointments',
    tip: 'Ask for early, evening or video visits, and whether follow-ups can be by message.',
  },
  lang: {
    label: 'Language',
    tip: 'Ask for an interpreter when you book. Many clinics and hospitals provide one free.',
  },
  trust: {
    label: 'Bad past experiences with care',
    tip: 'Bring someone with you, ask what gets written down, and remember you can say no or change provider.',
  },
  nrg: {
    label: 'No energy to set it up',
    tip: 'Ask someone to make one call or fill in one form for you. Each support below now shows one step only.',
  },
  priv: {
    label: 'No private space',
    tip: 'Try text or chat services, or take calls on a walk or in a parked car.',
  },
  self: { label: 'On my own first' },
  peer: { label: 'People who have been through it' },
  talk: { label: 'Talking with a therapist' },
  med: { label: 'Medicine as an option' },
  nomed: { label: 'Avoiding medicine if I can' },
  th: {
    label: 'Therapy helped',
    tip: "Tell a new therapist what helped last time, so you don't start over.",
  },
  tn: {
    label: "Therapy didn't fit",
    tip: "A different type of therapy or a different therapist can go very differently. Say what didn't work.",
  },
  mh: { label: 'Medicine helped', tip: 'Write down the name, dose and dates for your prescriber.' },
  mn: {
    label: "Medicine didn't help or had side effects",
    tip: "Write down the name, dose, how long you took it and what happened. Don't stop a current medicine on your own.",
  },
};
// How the "Make it fit you" options are grouped: question, then option ids from X
var XG = [
  {
    question: 'What gets in the way of getting help?',
    options: ['cost', 'ins', 'trans', 'time', 'lang', 'trust', 'nrg', 'priv'],
  },
  {
    question: 'What kind of support appeals to you?',
    options: ['self', 'peer', 'talk', 'med', 'nomed'],
  },
  { question: 'What have you tried before?', options: ['th', 'tn', 'mh', 'mn'] },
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
// "What got in the way of doing it?"
//   label  what the person picks
//   tip    shown when picked. Can be a function of (support id, saved answers) when it depends
//          on another answer.
var RB = {
  start: {
    label: 'Hard to start',
    tip: (n, S) =>
      'Shrink it to a two-minute version' +
      (S.h[n] === 0 ? ', or choose "I need a hand" above.' : '.'),
  },
  keep: {
    label: 'Hard to keep up',
    tip: 'Tie it to something you already do every day, like a meal or brushing your teeth.',
  },
  time: {
    label: 'Not enough time',
    tip: 'Look for a smaller version, or something to drop so it fits. "A lighter load" may help.',
  },
  tired: {
    label: 'Too tiring',
    tip: 'Worth checking your energy first. A medical check or better rest may need to come before this.',
  },
  fit: {
    label: "Didn't fit my life",
    tip: 'Change the when or where before giving up on the idea.',
  },
  ppl: {
    label: 'Other people made it harder',
    tip: 'Say what you need from them, or find one person who will back you up.',
  },
  unsure: {
    label: 'Not sure I was doing it right',
    tip: "Bring this one to a professional or a peer group, so someone can check how it's going.",
  },
};
// "What made you stop?" (tried before and it helped). Same fields as RB.
var STOP = {
  well: {
    label: 'I felt better and stopped',
    tip: "That's common. Restarting before things slide too far can help.",
  },
  busy: { label: 'Life got busy', tip: 'Pick a smaller version that fits how busy you are now.' },
  keep: RB.keep,
  ppl: RB.ppl,
  lost: {
    label: 'I lost the support I had',
    tip: 'Look for one person or service that could fill that role again.',
  },
};
// ===== More ways to get help with daily basics =====
// Shown on "Hands-on daily help", ordered by what this person said.
//   heading  group heading
//   ideas    list shown under it
var DG = {
  small: {
    heading: 'Make the basics smaller',
    ideas: [
      'Good-enough versions: dry shampoo, paper plates, no-cook meals, a "clean enough" bar',
      "Keep supplies where they're used, like a basket by the couch",
      'Do it alongside someone on a video call ("body doubling")',
    ],
  },
  off: {
    heading: 'Hand some of it off',
    ideas: [
      'Grocery delivery or pickup, prepared meals or meal kits',
      'Wash-and-fold laundry, or a cleaning service now and then',
      'Pharmacy delivery and automatic refills',
      'Automatic bill payments',
    ],
  },
  ppl: {
    heading: 'Lean on people',
    ideas: [
      'A meal train, or a simple schedule of who helps when',
      'Swap tasks with a friend: you cook, they clean',
      'A faith community or mutual aid group',
    ],
  },
  low: {
    heading: 'Free or low-cost help (US)',
    ideas: [
      'Call or text 211 for local help with food, rides and chores',
      'Meals on Wheels, mainly for older adults; some programs serve younger people with disabilities',
      'A Center for Independent Living, for people with disabilities of any age',
      'An Area Agency on Aging, for adults 60 and older and their caregivers',
      'Medicaid home care, a personal care aide for people who qualify',
      'SNAP, for help with food costs',
      'An occupational therapist, for easier ways to do daily tasks',
    ],
  },
};
