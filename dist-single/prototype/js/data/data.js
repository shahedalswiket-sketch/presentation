const AIR=[
 {c:'SV',logo:'https://www.google.com/s2/favicons?domain=saudia.com&sz=128',en:'Saudia',ar:'الخطوط السعودية',col:'#0E6B4F',url:'https://www.saudia.com'},
 {c:'XY',logo:'https://www.google.com/s2/favicons?domain=flynas.com&sz=128',en:'flynas',ar:'طيران ناس',col:'#00A6A6',url:'https://www.flynas.com'},
 {c:'F3',logo:'https://www.google.com/s2/favicons?domain=flyadeal.com&sz=128',en:'flyadeal',ar:'طيران أديل',col:'#7AA62B',url:'https://www.flyadeal.com'},
 {c:'RX',logo:'https://www.google.com/s2/favicons?domain=riyadhair.com&sz=128',en:'Riyadh Air',ar:'طيران الرياض',col:'#52154E',url:'https://www.riyadhair.com'}
];
const ROUTES=[['RUH','JED'],['RUH','DMM'],['JED','MED'],['DMM','AHB'],['RUH','TUU']];
const CITY={RUH:{en:'Riyadh',ar:'الرياض'},JED:{en:'Jeddah',ar:'جدة'},DMM:{en:'Dammam',ar:'الدمام'},MED:{en:'Madinah',ar:'المدينة'},AHB:{en:'Abha',ar:'أبها'},TUU:{en:'Tabuk',ar:'تبوك'}};
const FLIGHTS=[
 {id:'f1',a:1,no:'XY 234',dep:'19:45',arr:'21:30',cls:0,price:420,bag:'20',stops:0,dur:105},
 {id:'f2',a:2,no:'F3 118',dep:'20:30',arr:'22:15',cls:0,price:365,bag:'15',stops:0,dur:105},
 {id:'f5',a:1,no:'XY 356',dep:'13:10',arr:'16:55',cls:0,price:310,bag:'20',stops:1,dur:225},
 {id:'f3',a:0,no:'SV 1032',dep:'08:30',arr:'10:15',cls:0,price:540,bag:'23',stops:0,dur:105},
 {id:'f6',a:2,no:'F3 471',dep:'06:40',arr:'10:20',cls:0,price:295,bag:'15',stops:1,dur:220},
 {id:'f7',a:3,no:'RX 402',dep:'11:30',arr:'13:15',cls:0,price:610,bag:'23',stops:0,dur:105},
 {id:'f4',a:0,no:'SV 1056',dep:'16:15',arr:'18:00',cls:1,price:1150,bag:'32',stops:0,dur:105}
];
const HOTELS=[
 {id:'h1',en:'Riyadh Airport Marriott Hotel',ar:'فندق ماريوت مطار الرياض',rate:4.8,km:1.8,min:4,price:680,feat:['bus','quiet','wifi'],checkin:'15:00'},
 {id:'h2',en:'Radisson Hotel Riyadh Airport',ar:'فندق راديسون مطار الرياض',rate:4.6,km:3.2,min:6,price:520,feat:['bus','coffee','wifi'],checkin:'14:00'}
];
const RIDES=[
 {id:'r1',k:'taxi',url:null},
 {id:'r2',k:'careem',url:'https://www.careem.com'},
 {id:'r3',k:'uber',url:'https://www.uber.com/sa/en/'},
 {id:'r4',k:'metro',url:null}
];
const DEST=[
 {id:'d1',ar:'وسط الرياض (البطحاء)',en:'Downtown Riyadh (Al Batha)',km:36,metro:false},
 {id:'d2',ar:'حي العليا',en:'Al Olaya',km:32,metro:true},
 {id:'d3',ar:'المركز المالي (كافد)',en:'KAFD',km:26,metro:true},
 {id:'d4',ar:'بوليفارد رياض سيتي',en:'Boulevard Riyadh City',km:38,metro:false},
 {id:'d5',ar:'الدرعية',en:'Diriyah',km:42,metro:false},
 {id:'d6',ar:'جامعة الملك سعود',en:'King Saud University',km:45,metro:false}
];
function rideCalc(r,d){const km=d?d.km:35,r5=x=>Math.round(x/5)*5;
  if(r.k==='metro')return{...r,price:4,eta:`${Math.round(km*1.1)}–${Math.round(km*1.4)}`};
  const b={taxi:[20,2.1],careem:[12,1.7],uber:[14,1.75]}[r.k];
  return{...r,price:r5(b[0]+km*b[1]),eta:`${Math.round(km*.75)}–${Math.round(km*1.05)}`}}
const rideIc=k=>k==='taxi'?'car':k==='metro'?'train':'phone';
