/* 숨결 — English locale
 *
 * Every sentence shown on screen lives in this file; index.html and scoring.js
 * hold ids only. The structure mirrors locales/ko.js key for key.
 * The guided meditations linked here are Korean-language YouTube videos, so
 * video titles and channel names stay in Korean and recLead says so plainly.
 *
 * The language is chosen with the 한국어 / English button (saved in
 * localStorage as sb_lang). Without a saved choice the app opens in Korean.
 */
window.LOCALES = window.LOCALES || {};

window.LOCALES.en = {
  lang: "en",

  ui: {
    brand: "OWN YOUR CALM",
    brandSub: "Meditation check-in",
    wordmark: "OWN YOUR CALM",
    docTitle: "OWN YOUR CALM — Meditation Check-in",
    docDesc:
      "15 questions about your sleep, body and mind today, plus three meditations and a 7-day plan picked to fit you.",
    startKicker: "Meditation check-in · 15 questions",
    startTitle: "If your body rested, but your mind didn't",
    startLead:
      "You don't have to force positivity. Find the right 3-minute calm for where you are right now.",
    startMeta: "About 3 minutes · Plays right away on YouTube",
    startBtn: "Start the 3-minute check-in →",
    resumeBtn: "Continue",
    chipLabel: "Pick the moments that sound like you lately",
    chipCount: "{n} / 6",
    chipsFeedback: "You picked the moments that sound like you right now",
    chips: [
      "Off work, but my head is still on the clock",
      "I rest all weekend and Monday still feels heavy",
      "The moment I put my phone down, worries fill the space",
      "So many people to look after, and I come last",
      "I snap at someone close, then regret it",
      "At bedtime, something I said today keeps replaying"
    ],
    flowKicker: "Breath · Shoulders · Head · Mind",
    flowTitle: "What happens after three minutes",
    flow: [
      { key: "Breath", text: "Your breath lengthens on its own" },
      { key: "Shoulders", text: "Shoulders that were up begin to drop" },
      { key: "Head", text: "The noise in your head quiets, one sound at a time" },
      { key: "Mind", text: "A small calm slowly fills the space" }
    ],
    routineKicker: "Three minutes, tonight",
    routineTitle: "A three-minute ritual for tonight",
    routine: [
      { n: "01", title: "Notifications OFF for a moment", desc: "Just three minutes with nothing asking for your attention." },
      { n: "02", title: "Three warm breaths", desc: "Breathe in through the nose, warm and easy; out a little longer. Three times." },
      { n: "03", title: "Play the guide that fits you", desc: "One guided meditation, chosen for you, ready to play." }
    ],
    lastLabel: "Last result",
    viewLastBtn: "See last result",
    progress: "{n} / {total}",
    back: "Back",
    next: "Next",
    multiHint: "You can choose up to 2",
    multiSwap: "You can choose up to 2. The first choice was replaced with the new one.",
    exclusiveNotice: "This answer can't be combined with another. Your other choices were cleared.",
    resultKicker: "Your result",
    affinityTitle: "Among the five fits",
    recTitle: "These three, for now",
    recLead:
      "All three are guided meditations you can play right away on YouTube. The guided meditations are in Korean. Press play and the video begins at the marked point. Listening on with the screen off is available with YouTube Premium.",
    listen: "Listen on YouTube",
    fromAt: "From {time}",
    lengthLabel: "Length {dur}",
    firstLabel: "First",
    rankLabel: "#{n}",
    avoidTitle: "Better to avoid for now",
    noteTitle: "A note",
    note:
      "This result is a guide for choosing a meditation. It is not a medical diagnosis or treatment. If sleep problems or anxiety last a long time, please talk with a professional.",
    again: "Take the check-in again",
    afterKicker: "After seven days",
    afterTitle: "Three things that stay after seven days",
    after: [
      { mark: "i", title: "My fatigue pattern", desc: "You begin to notice sooner what it is that wears you out." },
      { mark: "ii", title: "The feel of setting a thought down", desc: "You carry the felt sense that a thought can be set down without being pushed away." },
      { mark: "iii", title: "A three-minute breathing habit", desc: "Three minutes a day to look after yourself finds a natural place in your routine." }
    ],
    together: "Also close · {name}",
    promptLink: "Send me this week's plan in chat",
    adNote: "A YouTube ad may play first."
  },

  questions: [
    {
      id: "q1",
      axis: "Purpose",
      text: "If you press play today, what do you want most?",
      options: [
        { id: "q1_1", text: "I just want to fall asleep" },
        { id: "q1_2", text: "I want my mind to settle" },
        { id: "q1_3", text: "I want a clear head" },
        { id: "q1_4", text: "I want to be gentle with myself" },
        { id: "q1_5", text: "I want to loosen a stiff body" }
      ]
    },
    {
      id: "q2",
      axis: "Body",
      text: "Which part of your body is bothering you most right now?",
      options: [
        { id: "q2_1", text: "My neck and shoulders are stiff" },
        { id: "q2_2", text: "My lower back and hips feel heavy" },
        { id: "q2_3", text: "My stomach feels bloated and digestion is off" },
        { id: "q2_4", text: "My head and eyes feel heavy" },
        { id: "q2_5", text: "Nothing in particular", exclusive: true }
      ]
    },
    {
      id: "q3",
      axis: "Experience",
      text: "How much meditation have you done?",
      options: [
        { id: "q3_1", text: "This is my first time" },
        { id: "q3_2", text: "A few times" },
        { id: "q3_3", text: "Now and then, for under a year" },
        { id: "q3_4", text: "Almost every day" }
      ]
    },
    {
      id: "q4",
      axis: "Length",
      text: "How much time do you have today?",
      options: [
        { id: "q4_1", text: "3–5 minutes" },
        { id: "q4_2", text: "10–15 minutes" },
        { id: "q4_3", text: "20–30 minutes" },
        { id: "q4_4", text: "30 minutes or more — falling asleep is fine" }
      ]
    },
    {
      id: "q5",
      axis: "Time of day",
      text: "When do you expect to do it?",
      options: [
        { id: "q5_1", text: "Morning, as the day begins" },
        { id: "q5_2", text: "Midday, in a short free moment" },
        { id: "q5_3", text: "Evening, after work" },
        { id: "q5_4", text: "At bedtime" }
      ]
    },
    {
      id: "q6",
      axis: "Guidance style",
      text: "Which kind of guidance draws you in?",
      options: [
        { id: "q6_1", text: "Counting the breath" },
        { id: "q6_2", text: "Scanning the body from the toes up (body scan)" },
        { id: "q6_3", text: "Repeating warm phrases (loving-kindness)" },
        { id: "q6_4", text: "Picturing a scene (visualization)" },
        { id: "q6_5", text: "Letting sound and music carry me" }
      ]
    },
    {
      id: "q7",
      axis: "Voice",
      text: "Which guide's voice do you prefer?",
      options: [
        { id: "q7_1", text: "A calm female voice" },
        { id: "q7_2", text: "A low, slow male voice" },
        { id: "q7_3", text: "No voice — music and nature sounds" },
        { id: "q7_4", text: "Either is fine" }
      ]
    },
    {
      id: "q8",
      axis: "Breath",
      text: "How would you like to work with the breath?",
      options: [
        { id: "q8_1", text: "A long exhale to settle down" },
        { id: "q8_2", text: "Just watch the breath as it is" },
        { id: "q8_3", text: "Count the breaths" },
        { id: "q8_4", text: "Don't touch the breath at all" }
      ]
    },
    {
      id: "q9",
      axis: "Obstacle",
      text: "Where does your meditation usually fall apart?",
      options: [
        { id: "q9_1", text: "One thought keeps leading to the next" },
        { id: "q9_2", text: "Sleepiness takes over" },
        { id: "q9_3", text: "My body aches or the posture is uncomfortable" },
        { id: "q9_4", text: "Sounds and notifications around me get in the way" },
        { id: "q9_5", text: 'The thought "I\'m doing this wrong" creeps in' }
      ]
    },
    {
      id: "q10",
      axis: "Posture",
      text: "Which posture is most comfortable?",
      options: [
        { id: "q10_1", text: "Sitting" },
        { id: "q10_2", text: "Lying down" },
        { id: "q10_3", text: "Walking" },
        { id: "q10_4", text: "Anywhere, even on the move" }
      ]
    },
    {
      id: "q11",
      axis: "Outcome",
      text: "How do you want to feel when it ends?",
      options: [
        { id: "q11_1", text: "Asleep" },
        { id: "q11_2", text: "Like all the tension has drained out of my body" },
        { id: "q11_3", text: "Clear-headed" },
        { id: "q11_4", text: "Like I'm okay as I am" },
        { id: "q11_5", text: "More open toward other people" }
      ]
    },
    {
      id: "q12",
      axis: "Background sound",
      text: "What about background sound?",
      options: [
        { id: "q12_1", text: "Complete silence" },
        { id: "q12_2", text: "Nature sounds — water, wind, birds" },
        { id: "q12_3", text: "Soft music" },
        { id: "q12_4", text: "The guide's voice only" }
      ]
    },
    {
      id: "q13",
      axis: "Sleep and energy",
      text: "How are sleep and energy these days?",
      options: [
        { id: "q13_1", text: "I can't fall asleep easily" },
        { id: "q13_2", text: "I sleep but don't wake up refreshed" },
        { id: "q13_3", text: "Sleep is fine, but my head is crowded" },
        { id: "q13_4", text: "Both are fine" }
      ]
    },
    {
      id: "q14",
      axis: "Mood",
      text: "Which way does your heart weigh these days?",
      options: [
        { id: "q14_1", text: "Anxious, with worries that keep coming" },
        { id: "q14_2", text: "Drained and worn out" },
        { id: "q14_3", text: "Irritable and easily set off" },
        { id: "q14_4", text: "Looking for gratitude and calm" },
        { id: "q14_5", text: "Nothing much weighing on me", exclusive: true }
      ]
    },
    {
      id: "q15",
      axis: "Habit",
      text: "What kind of habit do you want it to become?",
      options: [
        { id: "q15_1", text: "Short, every day" },
        { id: "q15_2", text: "Two or three times a week, at length" },
        { id: "q15_3", text: "Something to reach for when needed" },
        { id: "q15_4", text: "Every night at bedtime" }
      ]
    }
  ],

  personas: {
    p_night: {
      name: "Night Harbor",
      identity: "Sets the mind down on the way to sleep",
      lead:
        "What you need tonight isn't a better meditation — it's a time to lie down and do nothing. Sleep doesn't come when you push it, so we start with a meditation that lets go of trying to fall asleep.",
      avoid:
        "Affirmations, energizing morning meditations, forceful breathing and bright rhythmic music will wake you up."
    },
    p_think: {
      name: "Mind Closet",
      identity: "Closes the drawers of the mind, one by one",
      lead:
        "Having many thoughts doesn't mean meditation isn't working — it means you have plenty of material to work with. Don't try to erase thoughts; start by turning your attention to something simple, like the breath or the belly.",
      avoid:
        "Long, story-driven visualizations feed the thinking, and videos over 30 minutes make you give up halfway."
    },
    p_body: {
      name: "Body Signal",
      identity: "The body speaks first",
      lead:
        "Right now your body comes before your mind. Loosening what's stiff and then resting still works far better. A meditation that moves through the body suits you more than sitting through it.",
      avoid:
        "Sitting still for 30 minutes from the start, high-intensity stretching videos and long silent tracks only make the discomfort louder."
    },
    p_five: {
      name: "The Five-Minute Gap",
      identity: "Makes a small opening in a busy day",
      lead:
        "This is a stretch where short and often wins. More than length, what matters is the feel of finishing without a break. Five minutes, done all the way through, is enough for today.",
      avoid:
        "Anything over 20 minutes makes even starting a burden, and sleep meditations played during the day will make the afternoon foggy."
    },
    p_heart: {
      name: "Open Heart",
      identity: "Opens the door to oneself and the world",
      lead:
        "Right now you need practice in accepting yourself more than in trying harder. Simply repeating phrases of loving-kindness is already a good start.",
      avoid:
        "Meditations that stress achievement and affirmations feel heavy, and silent-only tracks let the mind scatter first."
    }
  },

  videos: {
    v_sleep_scan: {
      title: "잠들기 전 바디스캔│하루의 마무리│들으며 꿀잠 주무세요",
      channel: "정목스님의 유나방송",
      why:
        "The first 30 minutes guide you through the body, and from 31:28 it continues into sleep music. You don't have to listen to all of it; if you fall asleep, just leave it on."
    },
    v_stone: {
      title: "수면유도 명상14 — 이완을 위한 시각화 명상 (숲 + 조약돌)",
      channel: "김주환의 내면소통 INZEUM",
      why:
        "A story of walking into a forest, becoming a pebble and sinking to the sea floor. Follow the scene instead of your thoughts and you drift off."
    },
    v_rest5: {
      title: "아무것도 하지 않는 5분 쉼 명상가이드ㅣ 에너지 재충전, 뇌휴식, 스트레스, 번아웃 예방",
      channel: "명상하는그녀_내안의별",
      why:
        "Five minutes of simply being, without even adjusting the breath. Use it on days when starting feels heavy — to lower the threshold."
    },
    v_mbsr: {
      title: "[처음 만나는 마음챙김 명상] 안희영 소장과 쉽게 배워보는 '호흡 마음챙김명상'",
      channel: "한국MBSR마음챙김연구소",
      why:
        "It explains why first, then moves into practice. A good fit if you relax once you understand the principle."
    },
    v_belly: {
      title: "딱 10분, 속이 편안한 복부 관찰 명상 (코끝, 호흡/독자를 위한 명상 길잡이)",
      channel: "김요가",
      why:
        "The simplest form: watching only the rise and fall of the belly. It gives you one point to hold when thoughts are many."
    },
    v_ebs: {
      title: "3강 마음 챙김 요가와 보디 스캔│김도연의 배워서 바로 써먹는 명상",
      channel: "EBS 평생학교",
      why:
        "Slowly release the neck and shoulders, then lie down and scan the body. It sends a signal to a body that has been sitting."
    },
    v_walk_park: {
      title: "산책하면서 듣는 명상 / 심신이완과 알아차림",
      channel: "요가은YoGaEun",
      why:
        "Ten minutes of noticing the feet, the breath and the sounds around you, one after another, as you walk. Fits a day when you can go outside."
    },
    v_metta_long: {
      title: "법상스님의 자비명상(실습) 유도명상, 들으면서 따라하는 자애명상 실습",
      channel: "법상스님의 목탁소리",
      why:
        "Starting with yourself, you send goodwill to a teacher, your parents, friends, and someone you dislike. You can go through the classic order of loving-kindness once, end to end."
    },
    v_metta_short: {
      title: "자애수행(사무량심 수행 - 첫번째)",
      channel: "사단법인 금선대",
      why:
        "Nine minutes of sending phrases between singing-bowl sounds. Fits a day when you want a short taste of loving-kindness."
    },
    v_five: {
      title: "5분 마음챙김 명상 - 마음을 다스리는 호흡 (스트레스 해소)",
      channel: "에일린 mind yoga",
      why:
        'Five minutes of saying "It\'s okay, as I am is enough" with each breath. You can take it out at any time of day.'
    },
    v_walk_doc: {
      title: "출근길에서도 할 수 있는 명상법?? '걷기명상방법'ㅣ 정신건강의학과 이화영 교수",
      channel: "순천향대학교 천안병원",
      why:
        "A psychiatrist points out the method itself from 1:50. A length that's easy to listen to on the move or while waiting."
    }
  },

  plan: {
    title: "Your 7-Day Meditation Plan",
    sub: "One a day, in order. If you miss a day, it's fine to push it to the next day.",
    day: "Day {n}",
    fitTitle: "What you answered today",
    fit: {
      cut: "Today, the first {n} minutes are enough."
    },
    lenSum: {
      q4_1: "Set at about 5 minutes a day.",
      q4_2: "Set at 10–15 minutes a day.",
      q4_3: "Set at 20–30 minutes a day.",
      q4_4: "No time limit set."
    },
    time: {
      q5_1: "Best in the morning, before the day opens.",
      q5_2: "Best in a short free moment in the middle of the day.",
      q5_3: "Best in the evening, when the day closes.",
      q5_4: "Best right before bed."
    },
    pose: {
      q10_1: "You prefer sitting, so only videos you can do seated were chosen — no walking.",
      q10_2: "You prefer lying down, so only ones you can listen to lying down were chosen.",
      q10_3: "You prefer walking, so the plan is arranged to include walking meditations.",
      q10_4: "You said anywhere, even on the move, is fine, so the plan includes walking meditations."
    },
    plans: {
      p_night: {
        lead: "A week of lying the body down at the same time each day, without forcing sleep. It doesn't need to be long.",
        walkLead: "A week of not forcing sleep — walking on the days you walk, and lying the body down on the others. It doesn't need to be long.",
        days: [
          { video: "v_rest5", why: "Start with the lightest one. Just five minutes of being still, without adjusting the breath." },
          { video: "v_sleep_scan", why: "The first meeting with a long body scan. Start at 02:45, and from 31:28 it continues into sleep music. If you fall asleep midway, leave it as it is." },
          { video: "v_stone", why: "Follow the scene of walking into a forest and becoming a pebble that sinks. When a thought comes along, just return to the scene." },
          { video: "v_rest5", why: "Whether you slept well or not, lie down again at the same time. Five minutes is enough today." },
          { video: "v_sleep_scan", why: "This time, following only from your toes to your knees is fine. You don't have to finish it." },
          { video: "v_stone", why: "If the scene has become comfortable, try listening to the end today. If you fall asleep, set the alarm off." },
          { video: "v_rest5", why: "A day to close the week. Change nothing — just rest for five minutes." }
        ],
        walk: {
          "1": { video: "v_walk_doc", why: "Three minutes on the move. While walking, just count the sensations in your feet; on the other days, lie down as planned." }
        },
        fill: ["v_rest5", "v_stone"]
      },
      p_think: {
        lead: "A week of giving you one point to hold instead of erasing thoughts. Only two things are used: the breath and the belly.",
        days: [
          { video: "v_mbsr", why: "Listen to why it works first, then go into the practice. Fits those who settle once they know the principle." },
          { video: "v_belly", why: "Watch only the rise and fall of the belly. When a thought arrives, say 'I'm thinking' and come back to the belly." },
          { video: "v_rest5", why: "Today, do nothing. Five minutes of letting thoughts be, without pushing them away." },
          { video: "v_five", why: 'Say "It\'s okay, as I am is enough" with each breath. A day to do one more short round.' },
          { video: "v_mbsr", why: "Back to the basics you heard once. Check for yourself whether you sway less than the first time." },
          { video: "v_belly", why: "Extend the time watching the belly. If you get sleepy, open your eyes slightly." },
          { video: "v_rest5", why: "Save this one for your busiest day. Five minutes is enough." }
        ],
        walk: {
          "2": { video: "v_walk_park", why: "Noticing the feet, the breath and the sounds around you, one after another, as you walk. When thoughts follow, return to the feet." }
        },
        fill: ["v_rest5", "v_belly"]
      },
      p_body: {
        lead: "A week of moving through the body first, before sitting through it. It starts by loosening the neck and shoulders.",
        days: [
          { video: "v_ebs", why: "Slowly release the neck and shoulders, then lie down and scan the body. Today, the yoga section alone is fine." },
          { video: "v_rest5", why: "A day to just rest without adjusting the breath. Letting go of the tension held in the neck and shoulders is enough." },
          { video: "v_belly", why: "A breath that comforts the belly. It starts at 01:50." },
          { video: "v_ebs", why: "This time, continue into the body scan. If something hurts, stop right there." },
          { video: "v_five", why: "Six minutes of attaching one phrase to the breath without moving the body. For low-energy days, to lower the threshold." },
          { video: "v_stone", why: "Lie down and follow the forest and pebble scene. A day you can listen without moving your body at all." },
          { video: "v_belly", why: "Close the week with the body. Watch only the movement of the belly." }
        ],
        walk: {
          "2": { video: "v_walk_park", why: "Noticing the feet, the breath and the sounds around you, one after another. Relax the neck and shoulders as you walk." },
          "5": { video: "v_walk_doc", why: "A three-minute one you can listen to on the move. Roll your shoulders once, big and slow, as you walk." },
          "6": { video: "v_walk_park", why: "Take a slightly longer walk. The same video sounds different the second time." }
        },
        fill: ["v_rest5", "v_belly", "v_five"]
      },
      p_five: {
        lead: "A week where not breaking the streak matters more than length. One a day, between five and ten minutes.",
        days: [
          { video: "v_five", why: "Start with five minutes of mindfulness. Just attach one phrase to the breath." },
          { video: "v_rest5", why: "Five minutes of doing nothing. You don't have to try hard." },
          { video: "v_belly", why: "The first ten-minute challenge. If it's too much, stop at five minutes." },
          { video: "v_five", why: "One more round of yesterday's five minutes. The same video is fine." },
          { video: "v_rest5", why: "A day for a short rest. Five minutes is enough." },
          { video: "v_belly", why: "A little longer on the weekend. Watch only the movement of the belly." },
          { video: "v_five", why: "The shortest day of the week. Five minutes is all it takes." }
        ],
        walk: {
          "2": { video: "v_walk_doc", why: "Three minutes on the move. While walking, count your breath just three times." },
          "6": { video: "v_walk_park", why: "Attach it to a weekend walk. One round is enough while you walk." }
        },
        fill: ["v_rest5", "v_five"]
      },
      p_heart: {
        lead: "A week of practicing acceptance of yourself instead of trying harder. It starts by simply repeating the phrases.",
        days: [
          { video: "v_metta_short", why: "A nine-minute loving-kindness practice. Send phrases between singing-bowl sounds." },
          { video: "v_metta_long", why: "Starting with yourself, widen it to someone close. It's okay if tears come midway." },
          { video: "v_five", why: 'Today, say "It\'s okay, as I am is enough" only to yourself.' },
          { video: "v_metta_short", why: "One more short round of loving-kindness. A day the phrases begin to stick." },
          { video: "v_metta_long", why: "You don't have to go as far as someone you dislike. Stop at someone close." },
          { video: "v_five", why: "Five minutes of self-kindness. Say it out loud today." },
          { video: "v_metta_short", why: "Closing the week with nine minutes again. See whether the phrases feel easier than the first time." }
        ],
        walk: {
          "1": { video: "v_walk_park", why: "You can send loving-kindness phrases while walking. Lay the phrases onto the sensations in your feet." }
        },
        fill: ["v_five", "v_metta_short"]
      }
    }
  }
};
