/* 자동 생성 파일 — 직접 고치지 말고 data/sets/*.json 을 고친 뒤 python3 tools/build_content.py 실행 */
window.DT_SETS = [
 {
  "id": "2026-11-dsb1",
  "title": "DSB1 DT Preview",
  "ko": "11월 DT 시험",
  "added": "2026-11-07",
  "source": [
   "ongdollScan_20261107_0001.pdf",
   "ongdollScan_20261107_0002.pdf"
  ],
  "units": [
   {
    "id": "like",
    "color": "var(--c1)",
    "emoji": "❄️",
    "title": "Do you like ~?",
    "ko": "좋아하니?",
    "page": "DSB1 42~43p",
    "tip": "💡 <b>You</b>로 물어보면 <b>I</b>로 대답해요.<br>💡 <b>he</b>로 물어보면 <b>he</b>로, <b>she</b>로 물어보면 <b>she</b>로!<br>💡 <b>Does</b>로 물어보면 <b>does / doesn't</b>로 대답해요.<br>예) Does she ~? → Yes, she does. / No, she doesn't.",
    "pool": [
     "snowboarding",
     "summer",
     "winter",
     "swimming"
    ],
    "items": [
     {
      "pic": "🏂",
      "q": "Do you like snowboarding?",
      "yn": "👍",
      "a": "Yes, I do. I like {snowboarding}."
     },
     {
      "pic": "🏂",
      "q": "Do you like snowboarding?",
      "yn": "👎",
      "a": "No, I don't. I don't like {snowboarding}."
     },
     {
      "pic": "☀️",
      "q": "Do you like summer?",
      "yn": "👍",
      "a": "Yes, I do. I like {summer}."
     },
     {
      "pic": "☀️",
      "q": "Do you like summer?",
      "yn": "👎",
      "a": "No, I don't. I don't like {summer}."
     },
     {
      "pic": "👦🏊",
      "q": "Does he like swimming?",
      "yn": "👍",
      "a": "Yes, {he} {does}. He likes swimming."
     },
     {
      "pic": "👦🏊",
      "q": "Does he like swimming?",
      "yn": "👎",
      "a": "No, {he} {doesn't}. He doesn't like swimming."
     },
     {
      "pic": "👧🪁",
      "q": "Does she like flying kites?",
      "yn": "👍",
      "a": "Yes, {she} {does}. She likes flying kites."
     },
     {
      "pic": "👧🪁",
      "q": "Does she like flying kites?",
      "yn": "👎",
      "a": "No, {she} {doesn't}. She doesn't like flying kites."
     }
    ]
   },
   {
    "id": "can",
    "color": "var(--c4)",
    "emoji": "🎹",
    "title": "Can you play ~?",
    "ko": "~할 수 있니?",
    "page": "DSB1 90~91p",
    "tip": "💡 Can you ~? = ~할 수 있니?<br>⭕ 할 수 있어: <b>Yes, I can.</b><br>❌ 할 수 없어: <b>No, I can't.</b>",
    "pool": [
     "tennis",
     "piano"
    ],
    "items": [
     {
      "pic": "🎾",
      "q": "Can you play tennis?",
      "yn": "👍",
      "a": "Yes, I {can}. I can play tennis."
     },
     {
      "pic": "🎾",
      "q": "Can you play tennis?",
      "yn": "👎",
      "a": "No, I {can't}. I can't play tennis."
     },
     {
      "pic": "🎹",
      "q": "Can you play the piano?",
      "yn": "👍",
      "a": "Yes, I {can}. I can play the piano."
     },
     {
      "pic": "🎹",
      "q": "Can you play the piano?",
      "yn": "👎",
      "a": "No, I {can't}. I can't play the piano."
     }
    ]
   },
   {
    "id": "much",
    "color": "var(--c3)",
    "emoji": "💰",
    "title": "How much is it?",
    "ko": "얼마예요?",
    "page": "DSB2 42~43p",
    "tip": "💡 지금 가격(세일 중인 가격): <b>How much is it? / How much are they?</b><br>💡 세일하기 전 가격: <b>How much was it? / How much were they?</b><br>🧸 하나면 is / was, 👢 두 개(짝)면 are / were",
    "pool": [
     "11",
     "18",
     "30",
     "45"
    ],
    "items": [
     {
      "pic": "🧸",
      "tag": "18$ ➜ 11$",
      "q": "I want a doll. How much is it?",
      "a": "It's {11} dollars. It's on sale."
     },
     {
      "pic": "🧸",
      "tag": "18$ ➜ 11$",
      "q": "How much was it?",
      "a": "It {was} {18} dollars before."
     },
     {
      "pic": "👢",
      "tag": "45$ ➜ 30$",
      "q": "I want boots. How much are they?",
      "a": "They're {30} dollars. It's on sale."
     },
     {
      "pic": "👢",
      "tag": "45$ ➜ 30$",
      "q": "How much were they?",
      "a": "They {were} {45} dollars before."
     }
    ]
   },
   {
    "id": "eat",
    "color": "var(--c2)",
    "emoji": "🍕",
    "title": "What did you eat?",
    "ko": "뭐 먹었니?",
    "page": "DSB2 90~91p",
    "tip": "💡 eat ➜ <b>ate</b> : 먹었다<br>💡 drink ➜ <b>drank</b> : 마셨다",
    "pool": [
     "salad",
     "milk",
     "pizza",
     "water"
    ],
    "items": [
     {
      "pic": "🥗",
      "q": "What did you eat?",
      "a": "I {ate} some {salad}."
     },
     {
      "pic": "🥛",
      "q": "What did you drink?",
      "a": "I {drank} some {milk}."
     },
     {
      "pic": "🍕",
      "q": "What did you eat?",
      "a": "I {ate} some {pizza}."
     },
     {
      "pic": "💧",
      "q": "What did you drink?",
      "a": "I {drank} some {water}."
     }
    ]
   },
   {
    "id": "doing",
    "color": "var(--c5)",
    "emoji": "🎮",
    "title": "What are you doing?",
    "ko": "뭐 하고 있니?",
    "page": "DSB3 42~43p",
    "tip": "💡 <b>~ing</b> : ~하는 중이에요.<br>💡 뒤에 오는 말을 보고 알맞은 행동 단어를 넣어요.<br>water ➜ drinking, sandwich ➜ eating, video games ➜ playing, medicine ➜ taking",
    "pool": [
     "drinking",
     "eating",
     "playing",
     "taking",
     "laughing",
     "swimming"
    ],
    "items": [
     {
      "pic": "🥤",
      "q": "What are you doing?",
      "a": "I am {drinking} water."
     },
     {
      "pic": "🥪",
      "q": "What are you doing?",
      "a": "I am {eating} a sandwich."
     },
     {
      "pic": "🎮",
      "q": "What is she doing?",
      "a": "She is {playing} video games."
     },
     {
      "pic": "💊",
      "q": "What is she doing?",
      "a": "She is {taking} medicine."
     },
     {
      "pic": "😂",
      "q": "What is he doing?",
      "a": "He is {laughing}."
     },
     {
      "pic": "🏊",
      "q": "What are they doing?",
      "a": "They are {swimming}."
     }
    ]
   }
  ],
  "alt": {
   "he": [
    "she",
    "I"
   ],
   "she": [
    "he",
    "I"
   ],
   "does": [
    "do",
    "is"
   ],
   "doesn't": [
    "don't",
    "isn't"
   ],
   "can": [
    "can't",
    "do"
   ],
   "can't": [
    "can",
    "don't"
   ],
   "was": [
    "were",
    "is"
   ],
   "were": [
    "was",
    "are"
   ],
   "ate": [
    "eat",
    "drank"
   ],
   "drank": [
    "drink",
    "ate"
   ]
  },
  "vocabTitle": "DT REVIEW VOCAB LIST",
  "vocab": [
   {
    "en": "fifteen",
    "ko": "15 (열다섯)",
    "pic": "1️⃣5️⃣"
   },
   {
    "en": "run-ran",
    "ko": "뛰다",
    "pic": "🏃",
    "past": "뛰었다"
   },
   {
    "en": "count-counted",
    "ko": "숫자를 세다",
    "pic": "🔢",
    "past": "숫자를 셌다"
   },
   {
    "en": "catch-caught",
    "ko": "잡다",
    "pic": "🧤",
    "past": "잡았다"
   },
   {
    "en": "sell-sold",
    "ko": "판매하다",
    "pic": "🏪",
    "past": "팔았다"
   },
   {
    "en": "grow-grew",
    "ko": "자라나다",
    "pic": "🌱",
    "past": "자랐다"
   },
   {
    "en": "growl",
    "ko": "으르렁거리다",
    "pic": "🐻"
   },
   {
    "en": "grant-granted",
    "ko": "(소원 등을) 들어주다",
    "pic": "🌠",
    "past": "들어주었다"
   },
   {
    "en": "fly-flew",
    "ko": "날다",
    "pic": "🕊️",
    "past": "날았다"
   },
   {
    "en": "blow-blew",
    "ko": "바람 등을 입으로 불다",
    "pic": "🌬️",
    "past": "불었다"
   },
   {
    "en": "move",
    "ko": "움직이다",
    "pic": "🚚"
   },
   {
    "en": "plant",
    "ko": "심다",
    "pic": "🪴"
   },
   {
    "en": "stay",
    "ko": "머무르다",
    "pic": "🏠"
   },
   {
    "en": "behind",
    "ko": "뒤에",
    "pic": "🫣"
   },
   {
    "en": "stretch-stretched",
    "ko": "기지개를 펴다",
    "pic": "🙆",
    "past": "기지개를 폈다"
   },
   {
    "en": "foolish",
    "ko": "어리석은",
    "pic": "🤪",
    "same": "silly"
   },
   {
    "en": "silly",
    "ko": "어리석은",
    "pic": "🙃",
    "same": "foolish"
   },
   {
    "en": "nice",
    "ko": "좋은, 착한",
    "pic": "😊"
   },
   {
    "en": "wise",
    "ko": "현명한",
    "pic": "🦉"
   },
   {
    "en": "cheap",
    "ko": "저렴한",
    "pic": "🪙"
   },
   {
    "en": "expensive",
    "ko": "비싼",
    "pic": "💎"
   },
   {
    "en": "musical instrument",
    "ko": "악기",
    "pic": "🎻"
   },
   {
    "en": "piano",
    "ko": "피아노",
    "pic": "🎹"
   },
   {
    "en": "drum",
    "ko": "드럼",
    "pic": "🥁"
   },
   {
    "en": "soccer",
    "ko": "축구",
    "pic": "⚽"
   },
   {
    "en": "flute",
    "ko": "플루트",
    "pic": "🪈"
   },
   {
    "en": "bridge",
    "ko": "다리",
    "pic": "🌉"
   }
  ]
 },
 {
  "id": "2026-11-dsb1-l9",
  "title": "DSB1 Lesson9: The Silly Wishes",
  "ko": "Lesson 9 단어 시험",
  "added": "2026-11-12",
  "source": [
   "DSB PRETEST.pdf"
  ],
  "units": [],
  "vocabTitle": "DSB1 Lesson9 (20개)",
  "vocab": [
   {
    "en": "lazy",
    "ko": "게으른",
    "pic": "😴"
   },
   {
    "en": "dinner",
    "ko": "저녁 식사",
    "pic": "🍝"
   },
   {
    "en": "wish",
    "ko": "소원",
    "pic": "🌠"
   },
   {
    "en": "cupboard",
    "ko": "찬장",
    "pic": "🗄️"
   },
   {
    "en": "fridge",
    "ko": "냉장고",
    "pic": "🧊"
   },
   {
    "en": "stomach",
    "ko": "배, 복부",
    "pic": "🫃"
   },
   {
    "en": "foolish",
    "ko": "어리석은 (f로 시작)",
    "pic": "🙃"
   },
   {
    "en": "plate",
    "ko": "접시",
    "pic": "🍽️"
   },
   {
    "en": "silly",
    "ko": "어리석은 (s로 시작)",
    "pic": "🤪"
   },
   {
    "en": "meal",
    "ko": "식사",
    "pic": "🍱"
   },
   {
    "en": "waste-wasted",
    "ko": "낭비하다",
    "pic": "🗑️",
    "past": "낭비했다"
   },
   {
    "en": "return-returned",
    "ko": "돌아오다, 돌려주다",
    "pic": "🔙",
    "past": "돌아왔다, 돌려줬다"
   },
   {
    "en": "clean-cleaned",
    "ko": "청소하다, 손질하다",
    "pic": "🧹",
    "past": "청소했다, 손질했다"
   },
   {
    "en": "cook-cooked",
    "ko": "요리하다",
    "pic": "👩‍🍳",
    "past": "요리했다"
   },
   {
    "en": "grant-granted",
    "ko": "(소원 등을) 들어주다",
    "pic": "🧞",
    "past": "들어줬다"
   },
   {
    "en": "disappear-disappeared",
    "ko": "사라지다",
    "pic": "💨",
    "past": "사라졌다"
   },
   {
    "en": "growl-growled",
    "ko": "꼬르륵 소리가 나다",
    "pic": "🥣",
    "past": "꼬르륵 소리가 났다"
   },
   {
    "en": "realize-realized",
    "ko": "깨닫다",
    "pic": "💡",
    "past": "깨달았다"
   },
   {
    "en": "laugh-laughed",
    "ko": "웃다",
    "pic": "😂",
    "past": "웃었다"
   },
   {
    "en": "appear-appeared",
    "ko": "나타나다",
    "pic": "✨",
    "past": "나타났다"
   }
  ]
 },
 {
  "id": "2026-11-dsb1-l10",
  "title": "DSB1 Lesson10: What are you doing?",
  "ko": "Lesson 10 단어 시험",
  "added": "2026-11-13",
  "source": [
   "Epson_20261113173647.pdf"
  ],
  "units": [],
  "vocabTitle": "DSB1 Lesson10 (20개)",
  "vocab": [
   {
    "en": "street",
    "ko": "거리, 도로",
    "pic": "🛣️"
   },
   {
    "en": "bird",
    "ko": "새",
    "pic": "🐦"
   },
   {
    "en": "kitchen",
    "ko": "부엌",
    "pic": "🍳"
   },
   {
    "en": "pretty",
    "ko": "예쁜",
    "pic": "🌸"
   },
   {
    "en": "child",
    "ko": "아이",
    "pic": "🧒"
   },
   {
    "en": "little",
    "ko": "작은",
    "pic": "🐜"
   },
   {
    "en": "tweet",
    "ko": "짹짹 (새가 우는 소리)",
    "pic": "🐤"
   },
   {
    "en": "upstairs",
    "ko": "위층에, 2층에",
    "pic": "🪜"
   },
   {
    "en": "poor",
    "ko": "불쌍한, 가련한",
    "pic": "😢"
   },
   {
    "en": "teeth",
    "ko": "치아, 이빨",
    "pic": "🦷"
   },
   {
    "en": "video game",
    "ko": "비디오 게임",
    "pic": "🎮"
   },
   {
    "en": "angry",
    "ko": "화난, 성난",
    "pic": "😠"
   },
   {
    "en": "itchy",
    "ko": "가려운",
    "pic": "😖"
   },
   {
    "en": "munch-munched",
    "ko": "아삭아삭 먹다",
    "pic": "🍪",
    "past": "아삭아삭 먹었다"
   },
   {
    "en": "run-ran",
    "ko": "달리다, 뛰다",
    "pic": "🏃",
    "past": "달렸다, 뛰었다"
   },
   {
    "en": "sing-sang",
    "ko": "노래하다, 지저귀다",
    "pic": "🎵",
    "past": "노래했다, 지저귀었다"
   },
   {
    "en": "chew-chewed",
    "ko": "씹다, 물어뜯다",
    "pic": "🍬",
    "past": "씹었다, 물어뜯었다"
   },
   {
    "en": "play-played",
    "ko": "놀다, (게임을) 하다",
    "pic": "🎲",
    "past": "놀았다, 했다"
   },
   {
    "en": "visit-visited",
    "ko": "방문하다, 찾아가다",
    "pic": "🏠",
    "past": "방문했다, 찾아갔다"
   },
   {
    "en": "shout-shouted",
    "ko": "소리치다, 외치다",
    "pic": "📣",
    "past": "소리쳤다, 외쳤다"
   }
  ]
 },
 {
  "id": "2026-11-dsb1-l11",
  "title": "DSB1 Lesson11: The Three Brothers and the Dragon",
  "ko": "Lesson 11 단어 시험",
  "added": "2026-11-18",
  "source": [
   "Epson_20261118175208.pdf"
  ],
  "units": [],
  "vocabTitle": "DSB1 Lesson11 (20개)",
  "vocab": [
   {
    "en": "dragon",
    "ko": "용",
    "pic": "🐉"
   },
   {
    "en": "path",
    "ko": "작은 길",
    "pic": "🛤️"
   },
   {
    "en": "tasty",
    "ko": "맛있는",
    "pic": "😋"
   },
   {
    "en": "skinny",
    "ko": "마른",
    "pic": "🧍"
   },
   {
    "en": "deep",
    "ko": "깊은",
    "pic": "🕳️"
   },
   {
    "en": "bridge",
    "ko": "다리",
    "pic": "🌉"
   },
   {
    "en": "meat",
    "ko": "고기",
    "pic": "🍖"
   },
   {
    "en": "behind",
    "ko": "~의 뒤에",
    "pic": "🔙"
   },
   {
    "en": "full",
    "ko": "가득한",
    "pic": "🪣"
   },
   {
    "en": "steam",
    "ko": "김, 수증기",
    "pic": "♨️"
   },
   {
    "en": "bone",
    "ko": "뼈",
    "pic": "🦴"
   },
   {
    "en": "cross-crossed",
    "ko": "건너다",
    "pic": "🚶",
    "past": "건넜다"
   },
   {
    "en": "breathe-breathed",
    "ko": "숨을 쉬다, 내뿜다",
    "pic": "😮‍💨",
    "past": "숨을 쉬었다, 내뿜었다"
   },
   {
    "en": "fight-fought",
    "ko": "싸우다",
    "pic": "⚔️",
    "past": "싸웠다"
   },
   {
    "en": "pretend-pretended",
    "ko": "~인 척하다",
    "pic": "🎭",
    "past": "~인 척했다"
   },
   {
    "en": "stretch-stretched",
    "ko": "뻗다, 늘이다",
    "pic": "🤸",
    "past": "뻗었다, 늘였다"
   },
   {
    "en": "kneel-kneeled",
    "ko": "무릎을 꿇다",
    "pic": "🧎",
    "past": "무릎을 꿇었다"
   },
   {
    "en": "sneak-snuck",
    "ko": "몰래 가다, 살금살금 가다",
    "pic": "🤫",
    "past": "몰래 갔다, 살금살금 갔다"
   },
   {
    "en": "sweep away-swept away",
    "ko": "떠내려가다",
    "pic": "🌊",
    "past": "떠내려갔다"
   },
   {
    "en": "rush-rushed",
    "ko": "서두르다, 급히 움직이다",
    "pic": "💨",
    "past": "서둘렀다, 급히 움직였다"
   }
  ]
 },
 {
  "id": "2026-11-dsb1-l12",
  "title": "DSB1 Lesson12: Whose jacket is it?",
  "ko": "Lesson 12 시험",
  "added": "2026-11-21",
  "source": [
   "KakaoTalk_Photo_2026-11-21-11-55-57.jpeg"
  ],
  "units": [
   {
    "id": "l12-whose",
    "color": "var(--c1)",
    "emoji": "🧥",
    "title": "Whose ~ is it?",
    "ko": "이거 누구 거야?",
    "page": "DSB1 95p",
    "tip": "💡 <b>Whose</b> 는 '누구의'라는 뜻이에요. 대답은 <b>It's mine.</b> (내 거야) 처럼 해요.<br>💡 <b>mine / yours / his / hers / ours / theirs</b> 는 뒤에 물건 이름을 안 붙여요. 그 자체로 '~의 것'이에요.<br>💡 <b>my / your / his / her / our / their</b> 는 뒤에 물건 이름을 꼭 붙여요.<br>예) It's <b>my</b> jacket. = It's <b>mine</b>.",
    "pool": [
     "mine",
     "yours",
     "his",
     "hers",
     "ours",
     "theirs",
     "my",
     "her"
    ],
    "items": [
     {
      "pic": "🙋🧥",
      "q": "Whose jacket is it?",
      "a": "It's {mine}."
     },
     {
      "pic": "👉☂️",
      "q": "Whose umbrella is it?",
      "a": "It's {yours}."
     },
     {
      "pic": "👦🖊️",
      "q": "Whose marker is it?",
      "a": "It's {his}."
     },
     {
      "pic": "👧📕",
      "q": "Whose textbook is it?",
      "a": "It's {hers}."
     },
     {
      "pic": "👨‍👩‍👦🏫",
      "q": "Whose classroom is it?",
      "a": "It's {ours}."
     },
     {
      "pic": "👬🐶",
      "q": "Whose dog is it?",
      "a": "It's {theirs}."
     },
     {
      "pic": "🙋🧥",
      "q": "Is this your jacket?",
      "a": "Yes, it's {my} jacket."
     },
     {
      "pic": "👧☂️",
      "q": "Is this her umbrella?",
      "a": "Yes, it's {her} umbrella."
     }
    ]
   }
  ],
  "chant": {
   "title": "인칭대명사 표",
   "ko": "나 ➜ 나의 ➜ 나를 ➜ 나의 것",
   "page": "DSB1 95p Chant",
   "tip": "💡 한 줄을 왼쪽부터 <b>주격 ➜ 소유격 ➜ 목적격 ➜ 소유대명사</b> 순서로 읽어요.<br>💡 <b>소유격</b>(my, your…) 뒤에는 물건 이름을 꼭 붙여요. 예) <b>my</b> jacket<br>💡 <b>소유대명사</b>(mine, yours…)는 뒤에 아무것도 안 붙여요. 그 자체로 '~의 것'이에요. 예) It's <b>mine</b>.<br>💡 <b>it</b> 은 '~의 것'이 없어서 칸이 비어 있어요 (–).",
   "cols": [
    "주격 (~은, ~는)",
    "소유격 (~의)",
    "목적격 (~을, ~를)",
    "소유대명사 (~의 것)"
   ],
   "rows": [
    {
     "ko": "나",
     "cells": [
      "I",
      "my",
      "me",
      "mine"
     ]
    },
    {
     "ko": "너",
     "cells": [
      "you",
      "your",
      "you",
      "yours"
     ]
    },
    {
     "ko": "그 (남자)",
     "cells": [
      "he",
      "his",
      "him",
      "his"
     ]
    },
    {
     "ko": "그녀 (여자)",
     "cells": [
      "she",
      "her",
      "her",
      "hers"
     ]
    },
    {
     "ko": "그것",
     "cells": [
      "it",
      "its",
      "it",
      "-"
     ]
    },
    {
     "ko": "우리",
     "cells": [
      "we",
      "our",
      "us",
      "ours"
     ]
    },
    {
     "ko": "너희",
     "cells": [
      "you",
      "your",
      "you",
      "yours"
     ]
    },
    {
     "ko": "그들",
     "cells": [
      "they",
      "their",
      "them",
      "theirs"
     ]
    }
   ]
  },
  "alt": {
   "mine": [
    "my",
    "me"
   ],
   "yours": [
    "your",
    "you"
   ],
   "hers": [
    "her",
    "she"
   ],
   "ours": [
    "our",
    "us"
   ],
   "theirs": [
    "their",
    "them"
   ],
   "my": [
    "mine",
    "me"
   ],
   "her": [
    "hers",
    "she"
   ]
  },
  "vocabTitle": "DSB1 Lesson12 (교과서 10개 + 소유대명사 6개)",
  "vgroups": [
   {
    "name": "교과서 1묶음",
    "icon": "🍎",
    "count": 5
   },
   {
    "name": "교과서 2묶음",
    "icon": "🍌",
    "count": 5
   },
   {
    "name": "소유대명사 (~의 것)",
    "icon": "🧩",
    "count": 6
   }
  ],
  "vocab": [
   {
    "en": "messy",
    "ko": "지저분한, 엉망인",
    "pic": "🌪️"
   },
   {
    "en": "classroom",
    "ko": "교실",
    "pic": "🏫"
   },
   {
    "en": "textbook",
    "ko": "교과서",
    "pic": "📕"
   },
   {
    "en": "floor",
    "ko": "바닥",
    "pic": "👣"
   },
   {
    "en": "wet",
    "ko": "젖은",
    "pic": "💧"
   },
   {
    "en": "umbrella",
    "ko": "우산",
    "pic": "☂️"
   },
   {
    "en": "marker",
    "ko": "매직펜, 마커",
    "pic": "🖊️"
   },
   {
    "en": "jacket",
    "ko": "재킷, 상의",
    "pic": "🧥"
   },
   {
    "en": "dirty",
    "ko": "더러운, 지저분한",
    "pic": "🧦"
   },
   {
    "en": "sure",
    "ko": "확신하는, 확실히 아는",
    "pic": "👌"
   },
   {
    "en": "mine",
    "ko": "나의 것",
    "pic": "🙋"
   },
   {
    "en": "yours",
    "ko": "너의 것",
    "pic": "👉"
   },
   {
    "en": "his",
    "ko": "그의 것",
    "pic": "👦"
   },
   {
    "en": "hers",
    "ko": "그녀의 것",
    "pic": "👧"
   },
   {
    "en": "ours",
    "ko": "우리의 것",
    "pic": "👨‍👩‍👦"
   },
   {
    "en": "theirs",
    "ko": "그들의 것",
    "pic": "👬"
   }
  ]
 },
 {
  "id": "2026-12-dsb2-l13",
  "title": "DSB2 Lesson13: The Boy Who Cried Wolf",
  "ko": "Lesson 13 단어 시험",
  "added": "2026-12-04",
  "source": [
   "DSB2_LESSON13_Pretest.jpg",
   "DSB2_LESSON13_VOCA.jpg"
  ],
  "units": [],
  "vocabTitle": "DSB2 Lesson13 (20개)",
  "vgroups": [
   {
    "name": "Vocabulary 1 (1~10번)",
    "icon": "🍎",
    "count": 10
   },
   {
    "name": "Vocabulary 2 (11~20번)",
    "icon": "🍌",
    "count": 10
   }
  ],
  "vocab": [
   {
    "en": "village",
    "ko": "(시골) 마을",
    "pic": "🏘️"
   },
   {
    "en": "sheep",
    "ko": "양, 양떼",
    "pic": "🐑"
   },
   {
    "en": "field",
    "ko": "밭, 들판",
    "pic": "🌾"
   },
   {
    "en": "boring",
    "ko": "재미없는, 지루한",
    "pic": "🥱"
   },
   {
    "en": "villager",
    "ko": "(시골) 마을 사람",
    "pic": "🧑‍🌾"
   },
   {
    "en": "chase-chased",
    "ko": "쫓다, 뒤쫓다",
    "pic": "🏃",
    "past": "쫓았다, 뒤쫓았다"
   },
   {
    "en": "stick",
    "ko": "막대기",
    "pic": "🪵"
   },
   {
    "en": "joke",
    "ko": "농담, 장난",
    "pic": "😜"
   },
   {
    "en": "bring-brought",
    "ko": "가져오다",
    "pic": "🧺",
    "past": "가져왔다"
   },
   {
    "en": "tease-teased",
    "ko": "놀리다, 장난하다",
    "pic": "😝",
    "past": "놀렸다, 장난했다"
   },
   {
    "en": "lie down-lay down",
    "ko": "눕다",
    "pic": "🛌",
    "past": "누웠다"
   },
   {
    "en": "bush",
    "ko": "덤불, 관목",
    "pic": "🌿"
   },
   {
    "en": "escape-escaped",
    "ko": "달아나다",
    "pic": "🚪",
    "past": "달아났다"
   },
   {
    "en": "save-saved",
    "ko": "구하다",
    "pic": "🛟",
    "past": "구했다"
   },
   {
    "en": "alone",
    "ko": "혼자",
    "pic": "🧍"
   },
   {
    "en": "confused",
    "ko": "혼란스러운",
    "pic": "😕"
   },
   {
    "en": "believe-believed",
    "ko": "믿다",
    "pic": "🤞",
    "past": "믿었다"
   },
   {
    "en": "truth",
    "ko": "사실, 진실",
    "pic": "✅"
   },
   {
    "en": "lie",
    "ko": "거짓말",
    "pic": "💬"
   },
   {
    "en": "liar",
    "ko": "거짓말쟁이",
    "pic": "🤥"
   }
  ]
 },
 {
  "id": "2026-12-dsb2-l14",
  "title": "DSB2 Lesson14: What are you playing?",
  "ko": "Lesson 14 단어 시험",
  "added": "2026-12-12",
  "source": [
   "27340.jpg",
   "27341.jpg"
  ],
  "units": [],
  "vocabTitle": "DSB2 Lesson 14 · Vocabulary List (47쪽)",
  "vgroups": [
   {
    "name": "Chant (1~10번)",
    "icon": "🎵",
    "count": 10
   },
   {
    "name": "Dialogue (11~20번)",
    "icon": "💬",
    "count": 10
   }
  ],
  "vocab": [
   {
    "en": "fast",
    "ko": "빠른",
    "pic": "⚡"
   },
   {
    "en": "jump-jumped",
    "ko": "뛰다, 점프하다",
    "pic": "🤾",
    "past": "뛰었다, 점프했다"
   },
   {
    "en": "tall",
    "ko": "키가 큰",
    "pic": "🦒"
   },
   {
    "en": "hit-hit",
    "ko": "때리다, 치다",
    "pic": "🏏",
    "past": "때렸다, 쳤다"
   },
   {
    "en": "strong",
    "ko": "강한, 힘센",
    "pic": "💪"
   },
   {
    "en": "golf",
    "ko": "골프",
    "pic": "⛳"
   },
   {
    "en": "high",
    "ko": "높이",
    "pic": "⬆️"
   },
   {
    "en": "field hockey",
    "ko": "필드하키",
    "pic": "🏑"
   },
   {
    "en": "roll-rolled",
    "ko": "구르다, 굴러가다",
    "pic": "🎳",
    "past": "굴렀다, 굴러갔다"
   },
   {
    "en": "far",
    "ko": "멀리",
    "pic": "🔭"
   },
   {
    "en": "ballpark",
    "ko": "야구장",
    "pic": "⚾"
   },
   {
    "en": "near",
    "ko": "(거리상으로) 가까운",
    "pic": "📍"
   },
   {
    "en": "interesting",
    "ko": "재미있는, 흥미로운",
    "pic": "🤩"
   },
   {
    "en": "skateboard-skateboarded",
    "ko": "스케이트 보드를 타다",
    "pic": "🛹",
    "past": "스케이트 보드를 탔다"
   },
   {
    "en": "dangerous",
    "ko": "위험한",
    "pic": "⚠️"
   },
   {
    "en": "safe",
    "ko": "안전한",
    "pic": "🦺"
   },
   {
    "en": "court",
    "ko": "(테니스) 경기장",
    "pic": "🎾"
   },
   {
    "en": "awesome",
    "ko": "기가 막히게 좋은, 굉장한",
    "pic": "🌟"
   },
   {
    "en": "racket",
    "ko": "(테니스 등의) 라켓",
    "pic": "🏸"
   },
   {
    "en": "outside",
    "ko": "밖, 바깥",
    "pic": "🌳"
   }
  ],
  "worksheet": {
   "words": [
    "golf",
    "high",
    "strong",
    "field hockey",
    "fast",
    "tall",
    "far",
    "outside",
    "racket",
    "awesome",
    "ballpark",
    "safe",
    "dangerous",
    "near",
    "court",
    "interesting"
   ],
   "verbs": [
    {
     "word": "hit-hit",
     "given": "present"
    },
    {
     "word": "roll-rolled",
     "given": "ko"
    },
    {
     "word": "jump-jumped",
     "given": "past"
    },
    {
     "word": "skateboard-skateboarded",
     "given": "ko"
    }
   ]
  }
 },
 {
  "id": "2026-12-dsb2-l15",
  "title": "DSB2 Lesson15: The Honest Woodcutter",
  "ko": "Lesson 15 단어 시험",
  "added": "2026-12-18",
  "source": [
   "Scan_20261218_171615.jpg",
   "Scan_20261218_171628.jpg"
  ],
  "units": [],
  "vocabTitle": "DSB2 Lesson 15 · Vocabulary List (71쪽)",
  "vgroups": [
   {
    "name": "Vocabulary 1 (1~10번)",
    "icon": "🍎",
    "count": 10
   },
   {
    "name": "Vocabulary 2 (11~20번)",
    "icon": "🍌",
    "count": 10
   }
  ],
  "vocab": [
   {
    "en": "chop-chopped",
    "ko": "자르다",
    "pic": "🪓",
    "past": "잘랐다"
   },
   {
    "en": "slip-slipped",
    "ko": "미끄러지다",
    "pic": "🧊",
    "past": "미끄러졌다"
   },
   {
    "en": "lose-lost",
    "ko": "잃어버리다",
    "pic": "🔍",
    "past": "잃어버렸다"
   },
   {
    "en": "bronze",
    "ko": "동",
    "pic": "🥉"
   },
   {
    "en": "silver",
    "ko": "은",
    "pic": "🥈"
   },
   {
    "en": "gold",
    "ko": "금",
    "pic": "🥇"
   },
   {
    "en": "honest",
    "ko": "정직한",
    "pic": "🤝"
   },
   {
    "en": "reward-rewarded",
    "ko": "상을 주다, 보상하다",
    "pic": "🏆",
    "past": "상을 주었다, 보상했다"
   },
   {
    "en": "keep-kept",
    "ko": "간직하다",
    "pic": "📦",
    "past": "간직했다"
   },
   {
    "en": "amazing",
    "ko": "놀라운",
    "pic": "🤩"
   },
   {
    "en": "sneaky",
    "ko": "교활한",
    "pic": "🦊"
   },
   {
    "en": "greedy",
    "ko": "욕심이 많은",
    "pic": "🤑"
   },
   {
    "en": "shiny",
    "ko": "빛나는",
    "pic": "✨"
   },
   {
    "en": "throw-threw",
    "ko": "던지다",
    "pic": "🥎",
    "past": "던졌다"
   },
   {
    "en": "pretend-pretended",
    "ko": "~인 척 하다",
    "pic": "🎭",
    "past": "~인 척 했다"
   },
   {
    "en": "mine",
    "ko": "나의 것",
    "pic": "🙋"
   },
   {
    "en": "turn-turned",
    "ko": "변하게 하다, 바꾸다",
    "pic": "🔄",
    "past": "변하게 했다, 바꿨다"
   },
   {
    "en": "teach-taught",
    "ko": "가르치다",
    "pic": "🧑‍🏫",
    "past": "가르쳤다"
   },
   {
    "en": "hop-hopped",
    "ko": "깡충깡충 뛰다",
    "pic": "🐇",
    "past": "깡충깡충 뛰었다"
   },
   {
    "en": "trouble",
    "ko": "문제, 곤란한 상황",
    "pic": "⚠️"
   }
  ],
  "worksheet": {
   "words": [
    "silver",
    "bronze",
    "honest",
    "gold",
    "amazing",
    "sneaky",
    "greedy",
    "mine",
    "shiny",
    "trouble"
   ],
   "wordClues": {
    "trouble": "문제, 곤란"
   },
   "verbs": [
    {
     "word": "slip-slipped",
     "given": "ko"
    },
    {
     "word": "lose-lost",
     "given": "present"
    },
    {
     "word": "reward-rewarded",
     "given": "ko"
    },
    {
     "word": "chop-chopped",
     "given": "present"
    },
    {
     "word": "keep-kept",
     "given": "past"
    },
    {
     "word": "throw-threw",
     "given": "ko"
    },
    {
     "word": "pretend-pretended",
     "given": "past"
    },
    {
     "word": "teach-taught",
     "given": "present"
    },
    {
     "word": "hop-hopped",
     "given": "present"
    },
    {
     "word": "turn-turned",
     "given": "ko"
    }
   ]
  }
 }
];
