import {verifyDailyWriting} from './tools/daily-writing-suite.mjs';
await verifyDailyWriting({level:'A2',unlinked:'change',cases:[
  [
    "В пункте выдачи",
    "parcel",
    "Szeretném átvenni egy csomagot",
    "Szeretnék átvenni egy csomagot.",
    "неопределённая"
  ],
  [
    "Перенос записи",
    "move-appointment",
    "Áttehetnénk az időpontot pénteken",
    "Áttehetnénk az időpontot péntekre?",
    "на какой день"
  ],
  [
    "Переезд",
    "move-into-flat",
    "Egy kisebb lakásban költözöm",
    "Egy kisebb lakásba költözöm.",
    "где?"
  ]
]});
