import {verifyDailyWriting} from './tools/daily-writing-suite.mjs';
await verifyDailyWriting({level:'B1',unlinked:'finish-shift',cases:[
 ['Ремонт в съёмной квартире','tap-still-drips','Már elzárom a vizet, de a csap még mindig csöpög','Már elzártam a vizet, de a csap még mindig csöpög',/уже выполнено/],
 ['Возврат покупки','return-item','Szeretnék kicserélni ezt a terméket','Ki szeretném cserélni ezt a terméket',/szeretném/],
 ['Обмен сменами','swap-a-shift','Tudnál veled műszakot cserélni','Tudnál velem műszakot cserélni',/с тобой/]
]});
