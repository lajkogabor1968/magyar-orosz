import {verifyDailyWriting} from './tools/daily-writing-suite.mjs';
await verifyDailyWriting({level:'B2',unlinked:'only-on-friday',cases:[
  [
    "Договориться о гибридной работе",
    "hybrid-trial",
    "Próbáljuk ki egy hónap múlva a hibrid munkarendet, aztán értékeljük az eredményt",
    "Próbáljuk ki egy hónapig a hibrid munkarendet, aztán értékeljük az eredményt.",
    "через месяц"
  ],
  [
    "Проверить новость перед пересылкой",
    "verify-before-sharing",
    "Addig nem küldöm tovább a hírt, amikor nem találok független megerősítést",
    "Addig nem küldöm tovább a hírt, amíg nem találok független megerősítést.",
    "границу ожидания"
  ],
  [
    "Выбрать транспорт для поездки",
    "rainy-day-transport",
    "Ha eleredne az eső, inkább busszal mennék, nem biciklivel",
    "Ha eleredne az eső, inkább busszal mennénk, nem biciklivel.",
    "От лица группы"
  ]
]});
