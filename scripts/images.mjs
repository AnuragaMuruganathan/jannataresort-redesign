// Optimises the resort's original photographs into local WebP. Usage: node scripts/images.mjs <source-dir>
import sharp from 'sharp';import fs from 'fs';import path from 'path';
const src=process.argv[2],out='public/img';
const J=[
['aerial','resort-aerial-2400.webp',1100,1350,{left:560,top:0,width:1100,height:1350}],
['pool-mist','homepage_0a92',920],['valley-wide','resort-aerial-2400.webp',1600],
['superior-1','accomodation_DSCF_2425',1400],['superior-2','accomodation_DSCF_4267',900],['superior-3','accomodation_53ae25b6',800],
['deluxe-1','accomodation_DSCF_2390',1400],['deluxe-2','accomodation_Deluxe_Suite_Bedroom1',900],['deluxe-3','accomodation_86da90b5',1100],
['villa1-1','One_Bedroom_Pool_Villa_No_Hammock',1400],['villa1-2','accomodation_One_Bed_Room_Pool_Villa_terrace6',900],['villa1-3','Jungle_Hammock_2',900],
['villa2-1','accomodation_011_A1528',1400],['villa2-2','accomodation_Two_bed_room_Pool1',900],['villa2-3','accomodation_011_A1352',900],
['offer-ubud','2_e25991ea64.png',1000],['offer-honeymoon','amateras_Poolside_Romantic',1000],['offer-reconnect','beyond_Tirta_Empul',1200],['offer-campuhan','beyond_b1040362',1300],
['dine-day','amateras-terrace-2400',1600],['dine-night','dining_LKP_52625',1600],['floating','amateras_APP_4627',800],['tea','Afternoon_Tea',800],['candles','amateras_Romantic_Dinner_at_Yoga',800],['cinema','amateras_Movie_Night',800],['dance','dining_17_Years',900],
['massage','Massage_1',1300],['spa-room','champaka_spa_Champaka_Spa_Room',1100],['bath','champaka_spa_DSC_08817',1100],['shala','yoga_shala_Yoga_Studio1',1100],['yoga','yoga_shala_Yin_Yang_Yogaudd_2024',1100],
['w-magnifique','other_Magnifique',1300],['w-eternal','other_Eternal',1300],['w-hastina','hastina-pura-1600',1300],['w-jewel','other_Balinese_Jewel',1300],['w-dream','other_Dream_Proposal',1300],
['a-palace','beyond_f74f2eac',800],['a-market','beyond_Ubud_Market',900],['a-monkey','beyond_2b0633f0',800],['a-tirta','ismail_hamzah',1100],['a-terrace','niklas_weiss',1100],['a-raft','beyond_3a6827ca',800],['a-uluwatu','beyond_ebb64e40',731],['a-penjor','ceremonie7',800],
];
const files=fs.readdirSync(src);const manifest={};
for(const[n,m,w,h,ex]of J){const f=files.find(x=>x.startsWith(m));if(!f){console.log('MISSING',n,m);continue}
 let s=sharp(path.join(src,f)).rotate();if(ex)s=s.extract(ex);
 const i=await s.resize({width:w,withoutEnlargement:true}).webp({quality:76,effort:5}).toFile(`${out}/${n}.webp`);manifest[n]=[i.width,i.height];
 const sm=Math.min(i.width,640);await sharp(`${out}/${n}.webp`).resize({width:sm}).webp({quality:72}).toFile(`${out}/${n}-s.webp`)}
fs.writeFileSync('components/images.json',JSON.stringify(manifest));
for(const b of['jannata-logo.png','jannata-logo-white.png','world-luxury-hotel-awards-2025.webp','tripadvisor-travelers-choice-2025.png'])fs.copyFileSync(path.join(src,b),'public/brand/'+b);
fs.copyFileSync(path.join(src,'icon.png'),'app/icon.png');
