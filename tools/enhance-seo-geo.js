const fs=require('fs');
const path=require('path');
const root=path.resolve(__dirname,'..');
const indexPath=path.join(root,'index.html');
let html=fs.readFileSync(indexPath,'utf8');

const domain='https://villamanon-rental.kohconcept.com/';
const title='Villa Manon Rawai Phuket | 4-Bedroom Private Pool Villa';
const description='Rent Villa Manon in Rawai, Phuket: 4 bedrooms, 5 bathrooms, a private 7 × 3 m pool, tropical garden and covered parking for up to 8 guests.';
html=html.replace(/<title>[\s\S]*?<\/title>/,`<title>${title}</title>`)
  .replace(/<meta name="description" content="[^"]*">/,`<meta name="description" content="${description}">`)
  .replace(/<meta property="og:title" content="[^"]*">/,`<meta property="og:title" content="Villa Manon | Private Pool Villa in Rawai, Phuket">`)
  .replace(/<meta property="og:description" content="[^"]*">/,`<meta property="og:description" content="Private 4-bedroom villa for 8 guests in Rawai, with 5 bathrooms, a 7 × 3 m pool, tropical garden and covered parking.">`)
  .replace(/<meta name="twitter:title" content="[^"]*">/,`<meta name="twitter:title" content="Villa Manon | Private Pool Villa in Rawai, Phuket">`)
  .replace(/<meta name="twitter:description" content="[^"]*">/,`<meta name="twitter:description" content="Private 4-bedroom villa for 8 guests in Rawai, Phuket, with 5 bathrooms and a 7 × 3 m pool.">`);

if(!html.includes('name="geo.region"')){
  html=html.replace('<meta name="theme-color" content="#06131c">','<meta name="theme-color" content="#06131c"><meta name="geo.region" content="TH-83"><meta name="geo.placename" content="Rawai, Phuket"><meta name="format-detection" content="telephone=no">');
}

const structuredData={
  '@context':'https://schema.org',
  '@graph':[
    {
      '@type':'WebSite','@id':`${domain}#website`,url:domain,name:'Villa Manon',alternateName:'Villa Manon Rawai',
      inLanguage:['en','fr','th','ru','zh-CN']
    },
    {
      '@type':'VacationRental','@id':`${domain}#villa`,identifier:'villa-manon-rawai',name:'Villa Manon',url:domain,
      mainEntityOfPage:{'@id':`${domain}#website`},additionalType:'https://schema.org/House',
      description:'Private four-bedroom pool villa in Rawai, Phuket for up to eight guests, with five bathrooms, a tropical garden and covered parking.',
      image:Array.from({length:8},(_,i)=>`${domain}assets/images/villa-manon/villa-manon-${String(i+1).padStart(2,'0')}.webp`),
      address:{'@type':'PostalAddress',streetAddress:'20/170 King Suksan 4, Moo 4',addressLocality:'Rawai',addressRegion:'Phuket',addressCountry:'TH'},
      checkinTime:'15:00:00+07:00',checkoutTime:'11:00:00+07:00',knowsLanguage:['en','fr','th','ru','zh-CN'],
      containsPlace:{
        '@type':'Accommodation',additionalType:'EntirePlace',numberOfBedrooms:4,numberOfBathroomsTotal:5,
        occupancy:{'@type':'QuantitativeValue',value:8},floorSize:{'@type':'QuantitativeValue',value:250,unitCode:'MTK'},
        amenityFeature:[
          ['Private 7 × 3 m swimming pool',true],['High-speed fiber Wi-Fi',true],['Air conditioning',true],
          ['Fully equipped kitchen',true],['Dishwasher',true],['Washing machine',true],['Netflix',true],
          ['Gas barbecue',true],['Tropical garden',true],['Covered parking for two cars and motorbikes',true]
        ].map(([name,value])=>({'@type':'LocationFeatureSpecification',name,value}))
      }
    }
  ]
};
html=html.replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>/,`<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`);

const section='<section class="section seo-location" id="location"><div class="wrap"><div class="kicker">VILLA MANON · RAWAI, PHUKET —</div><h2 class="serif">Plan your stay at Villa Manon</h2><p class="seo-location__lead">Villa Manon is an entire private villa in Rawai, in southern Phuket. It combines four bedrooms, five bathrooms, a 7 × 3 m swimming pool, a tropical garden and generous indoor-outdoor living spaces.</p><div class="seo-location__grid"><article><h3>Where is Villa Manon located?</h3><p>The villa is at 20/170 King Suksan 4, Moo 4, Rawai, Phuket, close to Rawai Beach, Nai Harn Beach, local restaurants and the Rawai seafood market.</p></article><article><h3>How many guests can stay?</h3><p>Villa Manon welcomes up to eight guests in four bedrooms. The property includes five bathrooms and is rented as an entirely private home.</p></article><article><h3>What does the villa include?</h3><p>Guests enjoy a private pool, high-speed fibre Wi-Fi, five QLED televisions with Netflix, a fully equipped kitchen, dishwasher, barbecue and covered parking.</p></article><article><h3>What are the arrival times?</h3><p>Check-in is from 3:00 PM and check-out is before 11:00 AM. Weekly housekeeping, linen and towel changes are included; electricity is charged separately.</p></article></div></div></section>';
if(html.includes('class="section seo-location"'))html=html.replace(/<section class="section seo-location"[\s\S]*?<\/section>/,section);
else html=html.replace('<section class="section gallery-section"',section+'<section class="section gallery-section"');

html=html.replaceAll('?v=manon-5','?v=manon-6');
html=html.replaceAll('?v=manon-6','?v=manon-7');
if(!html.includes('js/seo-translations.js'))html=html.replace('<script src="js/script.js?v=manon-7" defer></script>','<script src="js/seo-translations.js?v=manon-7" defer></script><script src="js/script.js?v=manon-7" defer></script>');
fs.writeFileSync(indexPath,html,'utf8');
console.log('SEO and GEO enhancements applied.');
