import fs from 'node:fs';

const files = ['index.html','css/style.css','js/script.js','js/translations.js','js/elena-translations.js','js/seo-translations.js','site.webmanifest','robots.txt','sitemap.xml'];
const replacements = [
  [/https:\/\/villamanon-rental\.kohconcept\.com\//g,'https://villadreamgarden.kohconcept.com/'],
  [/villamanon-rental\.kohconcept\.com/g,'villadreamgarden.kohconcept.com'],
  [/villa-manon-rawai/g,'dream-garden-pool-villa-rawai'],
  [/VILLA MANON/g,'DREAM GARDEN'],
  [/Villa Manon/g,'Dream Garden Pool Villa'],
  [/20\/170 King Suksan 4, Moo 4/g,'34/109 Soi Kokyang, Moo 7'],
  [/20%2F170%20King%20Suksan%204%2C%20Moo%204%2C%20Rawai%2C%20Phuket/g,'34%2F109%20Soi%20Kokyang%2C%20Moo%207%2C%20Rawai%2C%20Phuket%2083130'],
  [/250 m²/g,'180 m²'],
  [/250 square metres/g,'180 square metres'],
  [/480 m²/g,'490 m²'],
  [/7 × 3 m/g,'8.5 × 4 m'],
  [/7×3 m/g,'8.5×4 m'],
  [/7x3 m/gi,'8.5x4 m'],
  [/five QLED televisions with Netflix/gi,'one 65-inch television with Netflix and YouTube'],
  [/5 QLED TVs/g,'65\" TV'],
  [/5 QLED TELEVISIONS/g,'65\" TELEVISION'],
  [/5 QLED/g,'65\" TV'],
  [/private pool/gi,'private saltwater pool'],
  [/covered parking for two cars and motorbikes/gi,'covered parking for two cars'],
  [/POOL VILLA · RAWAI/g,'POOL VILLA · RAWAI · PHUKET']
  ,[/LUXURY, NATURE/g,'DREAM GARDEN']
  ,[/& ABSOLUTE/g,'YOUR PRIVATE']
  ,[/SERENITY/g,'ESCAPE']
  ,[/Your exceptional private villa in Phuket/g,'Modern comfort, tropical calm and total privacy']
  ,[/A unique experience where every detail is designed for your comfort and an unforgettable stay\./g,'Welcome to your private saltwater pool villa in Rawai — designed for effortless days, relaxed evenings and unforgettable stays.']
  ,[/assets\/videos\/video-01-7359219621e2\.mp4/g,'assets/videos/dream-garden-villa-tour.mp4']
];

for (const file of files) {
  if (!fs.existsSync(file)) continue;
  let source = fs.readFileSync(file,'utf8');
  for (const [pattern,value] of replacements) source = source.replace(pattern,value);
  const galleryNames = [
    'pool-day','pool-evening','bedroom','terrace-dining','pool-night',
    'bedroom-garden','terrace-loungers','garden','bedroom-terrace','pool-front',
    'living-room','terrace-day','pool-blue-hour','pool-night-wide','terrace-evening',
    'terrace-pool','covered-terrace','aerial-pool','kitchen-dining','aerial-villa'
  ];
  source = source.replace(/assets\/images\/villa-manon\/villa-manon-(\d{2})\.webp/gi,(_match,digits)=>{
    const number=((Number(digits)-1)%galleryNames.length)+1;
    return `assets/images/gallery/gallery-${String(number).padStart(2,'0')}-${galleryNames[number-1]}.webp`;
  });
  source = source
    .replace(/"floorSize":\{"@type":"QuantitativeValue","value":250/g,'"floorSize":{"@type":"QuantitativeValue","value":180')
    .replace(/POOL VILLA · RAWAI · PHUKET(?: · PHUKET)+/g,'POOL VILLA · RAWAI · PHUKET')
    .replace(/private saltwater pool Villa/g,'Private Pool Villa')
    .replace(/a 8\.5 × 4 m/g,'an 8.5 × 4 m')
    .replace(/>private saltwater pool</g,'>PRIVATE SALTWATER POOL<')
    .replace(/<source data-src="assets\/videos\/1000079846-web\.mp4" type="video\/mp4">/g,'<source data-src="assets/videos/video-01-7359219621e2.mp4" type="video/mp4">')
    .replace(/\+ MOTORBIKES/g,'SMART HOME')
    .replace(/สระว่ายน้ำส่วนตัวของวิลล่ามานอน/g,'สระว่ายน้ำส่วนตัวของดรีมการ์เดนพูลวิลล่า')
    .replace(/พื้นที่นั่งเล่นหลักของวิลล่ามานอน/g,'พื้นที่นั่งเล่นหลักของดรีมการ์เดนพูลวิลล่า');
  source = source
    .replace(/<meta name="geo\.position" content="[^"]+"><meta name="ICBM" content="[^"]+">/g,'')
    .replace(/,"geo":\{"@type":"GeoCoordinates","latitude":[^}]+\}/g,'')
    .replace(/OUTDOOR AREA/g,'LAND AREA')
    .replace(/✦ private saltwater pool/g,'✦ Private saltwater pool')
    .replace(/✦ Bathtub/g,'✦ Smart home system')
    .replace(/<\/svg> private saltwater pool/g,'</svg> PRIVATE SALTWATER POOL');
  source = source.replace('<video class="villa-main-video" muted playsinline preload="none">','<video class="villa-main-video" muted playsinline preload="none" poster="assets/images/gallery/gallery-13-pool-blue-hour.webp" aria-label="Dream Garden Pool Villa video tour">');
  if (file === 'index.html') {
    source = source.replace(
      /<section><h3>Website Publisher<\/h3><p>[\s\S]*?<\/p><\/section><section><h3>Hosting Provider<\/h3><p>[\s\S]*?<\/p><\/section>/,
      '<section><h3>Website Publisher</h3><p>Paradise Rawai Villa<br>Phuket, Thailand<br>Content Manager: Lionel Lopez<br>Email: <a href="mailto:villadreamgarden@gmail.com">villadreamgarden@gmail.com</a></p></section><section><h3>Hosting Provider</h3><p>Website hosting and technical management: Koh Concept<br>Infrastructure provider: HOSTINGER PTE LTD<br>16 Raffles Quay, #33-03, Hong Leong Building<br>Singapore 048581<br>Server location: Malaysia<br><a href="https://www.hostinger.com/" target="_blank" rel="noopener noreferrer">hostinger.com</a></p></section>'
    );
    const gallery = '<div class="gallery-grid">'
      + '<button class="gallery-item gallery-featured" type="button"><img src="assets/images/gallery/gallery-01-pool-day.webp" data-full="assets/images/gallery/gallery-01-pool-day.webp" alt="Dream Garden Pool Villa swimming pool by day" loading="lazy" decoding="async" width="1400" height="1400"></button>'
      + '<button class="gallery-item" type="button"><img src="assets/images/gallery/gallery-02-pool-evening.webp" data-full="assets/images/gallery/gallery-02-pool-evening.webp" alt="Pool and villa at dusk" loading="lazy" decoding="async" width="1600" height="1066"></button>'
      + '<button class="gallery-item" type="button"><img src="assets/images/gallery/gallery-03-bedroom.webp" data-full="assets/images/gallery/gallery-03-bedroom.webp" alt="Bright double bedroom" loading="lazy" decoding="async" width="1600" height="1066"></button>'
      + '<button class="gallery-item" type="button"><img src="assets/images/gallery/gallery-11-living-room.webp" data-full="assets/images/gallery/gallery-11-living-room.webp" alt="Open-plan living and dining area" loading="lazy" decoding="async" width="1600" height="1066"></button>'
      + '<button class="gallery-item" type="button"><img src="assets/images/gallery/gallery-06-bedroom-garden.webp" data-full="assets/images/gallery/gallery-06-bedroom-garden.webp" alt="Double bedroom opening onto the garden" loading="lazy" decoding="async" width="1600" height="1066"></button>'
      + '<button class="gallery-item" type="button"><img src="assets/images/gallery/gallery-04-terrace-dining.webp" data-full="assets/images/gallery/gallery-04-terrace-dining.webp" alt="Covered terrace with dining area" loading="lazy" decoding="async" width="1600" height="1066"></button>'
      + '<button class="gallery-item gallery-wide" type="button"><img src="assets/images/gallery/gallery-18-aerial-pool.webp" data-full="assets/images/gallery/gallery-18-aerial-pool.webp" alt="Aerial view of the pool and villa" loading="lazy" decoding="async" width="1600" height="1200"></button>'
      + '</div>';
    source = source.replace(/<div class="gallery-grid">[\s\S]*?<\/div><div class="gallery-heading-actions">/,gallery+'<div class="gallery-heading-actions">');
  }
  fs.writeFileSync(file,source);
}
