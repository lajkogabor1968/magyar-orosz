import {verifyDailyWriting} from './tools/daily-writing-suite.mjs';
await verifyDailyWriting({level:'A1',unlinked:'shop',demo:'payment',cases:[
  [
    "Бюро находок",
    "my-phone",
    "Ez a telefonod",
    "Ez a telefonom.",
    "«твой телефон»"
  ],
  [
    "Встреча с соседом",
    "intro",
    "Anna vagy.",
    "Anna vagyok.",
    "vagyok"
  ],
  [
    "В пекарне",
    "buy-roll",
    "Egy zsemle kérek",
    "Egy zsemlét kérek.",
    "прямого дополнения"
  ],
  [
    "Поездка на автобусе",
    "poss",
    "Van egy jegy.",
    "Van egy jegyem.",
    "jegyem"
  ],
  [
    "В кафе",
    "coffee",
    "Egy kávé kérek.",
    "Egy kávét kérek.",
    "винительном"
  ],
  [
    "На рынке",
    "buy-apples",
    "Két kilók almát kérek",
    "Két kiló almát kérek.",
    "единственном числе"
  ],
  [
    "Запись на приём",
    "book-visit",
    "Szeretném időpontot kérni",
    "Szeretnék időpontot kérni.",
    "неопределённый"
  ],
  [
    "Первый день на работе",
    "work-here",
    "Itt dolgozik",
    "Itt dolgozom.",
    "«ты работаешь»"
  ],
  [
    "Оплата в магазине",
    "ask-price",
    "Mennyi kerül ez",
    "Mennyibe kerül ez?",
    "mennyibe"
  ]
]});
