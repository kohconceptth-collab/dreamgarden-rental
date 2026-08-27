// Source script block 1
function hydrateVideoSources(video){
  const sources=[...video.querySelectorAll('source[data-src]')];
  if(!sources.length)return false;
  sources.forEach(source=>{
    source.src=source.dataset.src;
    source.removeAttribute('data-src');
  });
  video.preload='auto';
  video.load();
  return true;
}


// Replace the 100-request image sequence with one smooth, mobile-friendly video.
const giftPoster=document.getElementById('giftFrame');
const giftVideo=document.createElement('video');
giftVideo.id='giftVideo';
giftVideo.muted=true;
giftVideo.playsInline=true;
giftVideo.loop=true;
giftVideo.preload='none';
giftVideo.poster='assets/images/gift-hd/image-019.webp';
giftVideo.setAttribute('aria-label',giftPoster.alt);
giftVideo.innerHTML='<source data-src="assets/videos/video-villa-gift-generic-v2-web.mp4" type="video/mp4">';
giftPoster.replaceWith(giftVideo);

let giftVideoRequested=false;
let giftVideoInView=false;
const playGiftVideo=()=>{
  if(!giftVideoInView)return;
  if(giftVideo.ended||giftVideo.currentTime>=giftVideo.duration-0.05)giftVideo.currentTime=0;
  giftVideo.play().catch(()=>{});
};
if('IntersectionObserver' in window){
  const giftPreloadObserver=new IntersectionObserver(entries=>{
    if(!entries[0].isIntersecting||giftVideoRequested)return;
    giftVideoRequested=true;
    hydrateVideoSources(giftVideo);
    giftPreloadObserver.disconnect();
  },{rootMargin:'600px 0px',threshold:0});
  giftPreloadObserver.observe(giftVideo);
  const giftVideoObserver=new IntersectionObserver(entries=>{
    const entry=entries[0];
    giftVideoInView=entry.isIntersecting&&entry.intersectionRatio>=0.15;
    if(giftVideoInView){
      if(!giftVideoRequested){
        giftVideoRequested=true;
        hydrateVideoSources(giftVideo);
      }
      if(giftVideo.readyState>=3)playGiftVideo();
      else giftVideo.addEventListener('canplay',playGiftVideo,{once:true});
    }else{
      giftVideo.pause();
    }
  },{rootMargin:'0px',threshold:[0,0.15,0.7]});
  giftVideoObserver.observe(giftVideo);
}else{
  giftVideoInView=true;
  giftVideoRequested=true;
  hydrateVideoSources(giftVideo);
  giftVideo.addEventListener('canplay',playGiftVideo,{once:true});
}
document.addEventListener('visibilitychange',()=>{
  if(document.hidden)giftVideo.pause();
  else if(giftVideoInView)playGiftVideo();
});

// Source script block 2
// Villa video: play once when visible and hold naturally on the final frame.
(function(){
  const main=document.querySelector('.villa-main-video');
  const block=document.getElementById('villa');
  if(!main||!block)return;
  let inView=false;
  let mainRequested=false;
  function ensureMain(){
    if(mainRequested)return;
    mainRequested=true;
    hydrateVideoSources(main);
  }
  if('IntersectionObserver' in window){
    const preloadObserver=new IntersectionObserver(entries=>{
      if(!entries[0].isIntersecting)return;
      ensureMain();
      preloadObserver.disconnect();
    },{rootMargin:'500px 0px',threshold:0});
    preloadObserver.observe(block);

    const observer=new IntersectionObserver((entries)=>{
      const entry=entries[0];
      inView=entry.isIntersecting && entry.intersectionRatio>=0.15;
      if(inView){
        ensureMain();
        if(!main.ended){
          if(main.readyState>=2)main.play().catch(()=>{});
          else main.addEventListener('canplay',()=>{if(inView&&!main.ended)main.play().catch(()=>{})},{once:true});
        }
      }
      else main.pause();
    },{threshold:[0,0.15,0.5]});
    observer.observe(block);
  }

  document.addEventListener('visibilitychange',()=>{
    if(document.hidden){
      main.pause();
    }else if(inView&&!main.ended)main.play().catch(()=>{});
  });
})();

// Legal information dialog.
(function(){
  const modal=document.getElementById('legalInformationModal');
  const openButton=document.getElementById('openLegalInformation');
  const closeButton=document.getElementById('closeLegalInformation');
  if(!modal||!openButton||!closeButton)return;
  const open=()=>{
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('legal-modal-open');
    closeButton.focus();
  };
  const close=()=>{
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden','true');
    document.body.classList.remove('legal-modal-open');
    openButton.focus();
  };
  openButton.addEventListener('click',open);
  closeButton.addEventListener('click',close);
  modal.addEventListener('click',event=>{if(event.target===modal)close()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))close()});
})();

// Progressive image reveal for the villa album and Rawai destination cards.
(function(){
  const cards=[...document.querySelectorAll('.gallery-item, #rawai .place')];
  if(!cards.length)return;
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced){
    cards.forEach(card=>card.classList.add('is-visible'));
    return;
  }
  document.documentElement.classList.add('motion-ready');
  cards.forEach((card,index)=>{
    card.classList.add('visual-card');
    card.style.setProperty('--reveal-delay',`${(index%7)*90}ms`);
  });
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(!entry.isIntersecting)return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  },{threshold:.16,rootMargin:'0px 0px -5%'});
  cards.forEach(card=>observer.observe(card));
})();

// Source script block 3
(function(){
  const brand=document.getElementById('fullscreenBrand');
  if(!brand) return;
  async function toggleFullscreen(){
    try{
      const el=document.documentElement;
      const active=document.fullscreenElement||document.webkitFullscreenElement;
      if(active){
        if(document.exitFullscreen) await document.exitFullscreen();
        else if(document.webkitExitFullscreen) document.webkitExitFullscreen();
        return;
      }
      if(el.requestFullscreen){ await el.requestFullscreen({navigationUI:'hide'}).catch(()=>el.requestFullscreen()); }
      else if(el.webkitRequestFullscreen){ el.webkitRequestFullscreen(); }
    }catch(e){ /* Browser may block fullscreen outside supported contexts. */ }
  }
  brand.addEventListener('click',function(e){e.preventDefault();toggleFullscreen();});
  brand.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();toggleFullscreen();}});
})();

// Source script block 4
(function(){const m=document.getElementById('houseRulesModal'),o=document.getElementById('openHouseRules'),c=document.getElementById('closeHouseRules');if(!m||!o)return;const open=()=>{m.classList.add('open');m.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'};const close=()=>{m.classList.remove('open');m.setAttribute('aria-hidden','true');document.body.style.overflow=''};o.addEventListener('click',open);c&&c.addEventListener('click',close);m.addEventListener('click',e=>{if(e.target===m)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&m.classList.contains('open'))close()})})();

// Photo album lightbox.
(function(){
  const modal=document.getElementById('galleryLightbox');
  const previews=[...document.querySelectorAll('.gallery-item img')];
  const galleryCaptions={
    '01-piscine-facade.webp':'Main pool and tropical façade of Dream Garden Pool Villa',
    '02-piscine-jardin.webp':'private saltwater pool surrounded by the tropical garden',
    '06-terrasse-piscine.webp':'Poolside terrace and shallow pool area',
    'villa-preview-bathroom.webp':'Contemporary bathroom with bathtub and double vanity',
    'IMG-20251223-WA0086.webp':'Front view of the private saltwater pool and villa façade',
    'IMG-20251223-WA0087.webp':'Wide view of the pool and tropical courtyard',
    'IMG-20251223-WA0088.webp':'private saltwater pool framed by palm trees',
    'IMG-20251223-WA0089.webp':'Pool terrace with sun loungers',
    'IMG-20251223-WA0090.webp':'Spacious terrace beside the private saltwater pool',
    'IMG-20251223-WA0091.webp':'Pool corner and sun loungers beside the villa',
    'IMG-20251223-WA0092.webp':'Garden view across the private saltwater pool',
    'IMG-20251223-WA0093.webp':'Covered outdoor dining area overlooking the courtyard',
    'IMG-20251223-WA0094.webp':'Outdoor dining table on the covered terrace',
    'IMG-20251223-WA0095.webp':'Outdoor dining area opening onto the kitchen',
    'IMG-20251223-WA0096.webp':'Covered terrace with dining area and open kitchen',
    'IMG-20251223-WA0097.webp':'Shaded outdoor dining terrace beside the pool',
    'IMG-20251223-WA0098.webp':'Poolside terrace and villa living-room windows',
    'IMG-20251223-WA0099.webp':'Bright living room with colourful cushions',
    'IMG-20251223-WA0100.webp':'Open-plan living room facing the pool',
    'IMG-20251223-WA0101.webp':'Comfortable lounge with garden views',
    'IMG-20251223-WA0102.webp':'Spacious lounge and television area',
    'IMG-20251223-WA0103.webp':'Fully equipped kitchen and central island',
    'IMG-20251223-WA0104.webp':'Modern kitchen with generous work surfaces',
    'IMG-20251223-WA0105.webp':'Indoor dining room and open-plan living area',
    'IMG-20251223-WA0106.webp':'Pool-view bedroom',
    'IMG-20251223-WA0107.webp':'Garden-view bedroom with soft ambient lighting',
    'IMG-20251223-WA0109.webp':'Bathroom with double vanity and walk-in shower',
    'IMG-20251223-WA0110.webp':'Bathroom with bathtub, double vanity and walk-in shower',
    'IMG-20251223-WA0111.webp':'Pool-view bedroom with decorative artwork',
    'IMG-20251223-WA0112.webp':'Bedroom with handcrafted console and garden view',
    'IMG-20251223-WA0113.webp':'Bedroom with colourful Buddha artwork',
    'IMG-20251223-WA0114.webp':'Spacious bedroom with Buddha artwork and fitted wardrobes',
    'IMG-20251223-WA0115.webp':'Bedroom overlooking the pool',
    'IMG-20251223-WA0116.webp':'Open-plan lounge with kitchen and dining area',
    'IMG-20251223-WA0117.webp':'Living room opening directly onto the pool terrace',
    'IMG-20251223-WA0118.webp':'Overview of the living room and kitchen',
    'IMG-20251223-WA0119.webp':'Traditional Thai statue in the villa interior',
    'IMG-20251223-WA0120.webp':'Kitchen décor with the outdoor dining area beyond',
    'IMG-20251223-WA0121.webp':'Panoramic open-plan living room facing the pool',
    'IMG-20251223-WA0122.webp':'Indoor dining room with views of the pool',
    'IMG-20251223-WA0123.webp':'Modern kitchen viewed across the central island',
    'IMG-20251223-WA0124.webp':'Living room',
    'IMG-20251223-WA0125.webp':'Round dining table beside the fully equipped kitchen',
    'IMG-20251223-WA0126.webp':'Open-plan lounge, dining room and kitchen',
    'IMG-20251223-WA0127.webp':'Dining room with direct access to the pool terrace',
    'IMG-20251223-WA0128.webp':'Dining area overlooking the living room and garden',
    'IMG-20251223-WA0129.webp':'Living room with sliding doors to the courtyard',
    'IMG-20251223-WA0130.webp':'Bathroom with walk-in shower',
    'IMG-20251223-WA0131.webp':'Spacious bedroom opening onto the pool terrace',
    'IMG-20251223-WA0132.webp':'Naturally lit hallway connecting the villa bedrooms',
    'IMG-20251223-WA0133.webp':'Pool-view bedroom with colourful Buddha artwork',
    'IMG-20251223-WA0134.webp':'Front view of the bedroom with Buddha artwork',
    'IMG-20251223-WA0135.webp':'Spacious pool-view bedroom with colourful décor',
    'IMG-20251223-WA0136.webp':'Poolside bedroom with fitted wardrobes',
    'IMG-20251223-WA0137.webp':'Garden-view bedroom with colourful bedding',
    'IMG-20251223-WA0138.webp':'Garden-view bedroom with floral artwork',
    'IMG-20251225-WA0005.webp':'Villa plan',
    'IMG-20251225-WA0006.webp':'Open-plan living area overlooking the pool',
    'IMG-20251225-WA0007.webp':'Contemporary bathroom with walk-in shower',
    'IMG-20251225-WA0008.webp':'Garden-view bedroom with floral artwork',
    'IMG-20251225-WA0009.webp':'Pool-view bedroom with decorative artwork',
    'IMG-20251225-WA0010.webp':'Handcrafted console and decorative sculptures'
  };
  const photoCaptionKeys=[
    'pool','poolTerrace','masterBedroom','diningLiving','poolFacade',
    'masterGarden','poolFromTerrace','salaSeating','bedroomOne','pool',
    'livingOpen','poolTerrace','poolFacade','pool','poolFromTerrace',
    'salaLounge','sala','poolFacade','kitchen','mainLiving'
  ];
  const galleryCaptionTranslations={
    pool:['Dream Garden Pool Villa private saltwater pool','Piscine privée de Dream Garden Pool Villa','สระว่ายน้ำส่วนตัวของดรีมการ์เดนพูลวิลล่า','Частный бассейн Dream Garden Pool Villa','Dream Garden Pool Villa 私人泳池'],
    poolTerrace:['Pool and tropical terrace','Piscine et terrasse tropicale','สระว่ายน้ำและระเบียงเขตร้อน','Бассейн и тропическая терраса','泳池与热带露台'],
    sala:['Covered sala beside the pool','Sala couverte au bord de la piscine','ศาลาริมสระแบบมีหลังคา','Крытая сала у бассейна','泳池旁的有顶凉亭'],
    poolFromTerrace:['Pool viewed from the terrace','Piscine vue depuis la terrasse','วิวสระว่ายน้ำจากระเบียง','Вид на бассейн с террасы','从露台眺望泳池'],
    salaLounge:['Outdoor sala lounge','Salon extérieur de la sala','มุมนั่งเล่นกลางแจ้งในศาลา','Зона отдыха в открытой сала','凉亭户外休息区'],
    poolFacade:['Pool and modern villa façade','Piscine et façade contemporaine','สระว่ายน้ำและด้านหน้าวิลล่าสมัยใหม่','Бассейн и современный фасад виллы','泳池与现代别墅外观'],
    salaSeating:['Sala seating area','Espace détente de la sala','พื้นที่นั่งเล่นในศาลา','Зона отдыха в сала','凉亭休息区'],
    livingOpen:['Bright open-plan living room','Salon ouvert et lumineux','ห้องนั่งเล่นแบบเปิดโล่งและสว่าง','Светлая гостиная открытой планировки','明亮的开放式客厅'],
    kitchen:['Fully equipped modern kitchen','Cuisine moderne entièrement équipée','ครัวสมัยใหม่พร้อมอุปกรณ์ครบครัน','Современная полностью оборудованная кухня','设备齐全的现代厨房'],
    livingDining:['Living room and dining area','Salon et espace repas','ห้องนั่งเล่นและพื้นที่รับประทานอาหาร','Гостиная и обеденная зона','客厅与用餐区'],
    kitchenDetails:['Kitchen cabinetry and appliances','Rangements et équipements de la cuisine','ตู้และเครื่องใช้ในครัว','Кухонные шкафы и техника','厨房橱柜与电器'],
    livingSpacious:['Spacious living room','Salon spacieux','ห้องนั่งเล่นกว้างขวาง','Просторная гостиная','宽敞客厅'],
    kitchenIsland:['Kitchen island and dining area','Îlot de cuisine et espace repas','เคาน์เตอร์ครัวและพื้นที่รับประทานอาหาร','Кухонный остров и обеденная зона','厨房岛台与用餐区'],
    livingPool:['Living area overlooking the pool','Salon avec vue sur la piscine','ห้องนั่งเล่นมองเห็นสระว่ายน้ำ','Гостиная с видом на бассейн','俯瞰泳池的客厅'],
    lounge:['Contemporary lounge','Salon contemporain','มุมนั่งเล่นร่วมสมัย','Современная зона отдыха','现代休息区'],
    livingDetail:['Open-plan living room detail','Détail du salon ouvert','รายละเอียดห้องนั่งเล่นแบบเปิดโล่ง','Деталь гостиной открытой планировки','开放式客厅细节'],
    tvArea:['Living-room television area','Espace télévision du salon','มุมโทรทัศน์ในห้องนั่งเล่น','Телевизионная зона гостиной','客厅电视区'],
    diningLiving:['Dining and living room','Salle à manger et salon','ห้องรับประทานอาหารและห้องนั่งเล่น','Столовая и гостиная','餐厅与客厅'],
    mainLiving:['Dream Garden Pool Villa main living space','Pièce de vie principale de Dream Garden Pool Villa','พื้นที่นั่งเล่นหลักของดรีมการ์เดนพูลวิลล่า','Главная гостиная Dream Garden Pool Villa','Dream Garden Pool Villa 主起居空间'],
    masterBedroom:['Master bedroom','Chambre principale','ห้องนอนใหญ่','Главная спальня','主卧室'],
    masterGarden:['Master bedroom with garden view','Chambre principale avec vue jardin','ห้องนอนใหญ่พร้อมวิวสวน','Главная спальня с видом на сад','花园景观主卧'],
    masterFurnished:['Furnished master bedroom','Aménagement de la chambre principale','การตกแต่งห้องนอนใหญ่','Интерьер главной спальни','主卧陈设'],
    masterDressing:['Master-bedroom dressing area','Dressing de la chambre principale','พื้นที่แต่งตัวของห้องนอนใหญ่','Гардеробная главной спальни','主卧衣帽区'],
    walkIn:['Walk-in dressing room','Dressing ouvert','ห้องแต่งตัวแบบวอล์กอิน','Гардеробная','步入式衣帽间'],
    masterBathroom:['Master bathroom','Salle de bains principale','ห้องน้ำใหญ่','Главная ванная комната','主浴室'],
    bedroomOne:['First guest bedroom','Première chambre d’amis','ห้องนอนแขกห้องที่หนึ่ง','Первая гостевая спальня','第一间客房'],
    bedroomOneTv:['First bedroom with television','Première chambre avec télévision','ห้องนอนที่หนึ่งพร้อมโทรทัศน์','Первая спальня с телевизором','第一间卧室与电视'],
    bedroomOneInterior:['First bedroom interior','Intérieur de la première chambre','ภายในห้องนอนที่หนึ่ง','Интерьер первой спальни','第一间卧室内部'],
    ensuite:['En-suite bathroom','Salle de bains attenante','ห้องน้ำในตัว','Смежная ванная комната','套内浴室'],
    bedroomOneAlt:['First bedroom, alternate view','Première chambre, autre vue','ห้องนอนที่หนึ่งในอีกมุมหนึ่ง','Первая спальня, другой ракурс','第一间卧室另一视角'],
    bathroomOne:['Bathroom of the first bedroom','Salle de bains de la première chambre','ห้องน้ำของห้องนอนที่หนึ่ง','Ванная первой спальни','第一间卧室浴室'],
    bedroomTwo:['Second guest bedroom','Deuxième chambre d’amis','ห้องนอนแขกห้องที่สอง','Вторая гостевая спальня','第二间客房'],
    bedroomTwoGarden:['Second bedroom with garden view','Deuxième chambre avec vue jardin','ห้องนอนที่สองพร้อมวิวสวน','Вторая спальня с видом на сад','花园景观第二间卧室'],
    bedroomTwoInterior:['Second bedroom interior','Intérieur de la deuxième chambre','ภายในห้องนอนที่สอง','Интерьер второй спальни','第二间卧室内部'],
    bedroomTwoTv:['Second bedroom television area','Espace télévision de la deuxième chambre','มุมโทรทัศน์ในห้องนอนที่สอง','Телевизионная зона второй спальни','第二间卧室电视区'],
    bathroomTwo:['Bathroom of the second bedroom','Salle de bains de la deuxième chambre','ห้องน้ำของห้องนอนที่สอง','Ванная второй спальни','第二间卧室浴室'],
    bedroomThree:['Third guest bedroom','Troisième chambre d’amis','ห้องนอนแขกห้องที่สาม','Третья гостевая спальня','第三间客房'],
    bedroomThreeGarden:['Third bedroom with garden view','Troisième chambre avec vue jardin','ห้องนอนที่สามพร้อมวิวสวน','Третья спальня с видом на сад','花园景观第三间卧室'],
    bedroomThreeInterior:['Third bedroom interior','Intérieur de la troisième chambre','ภายในห้องนอนที่สาม','Интерьер третьей спальни','第三间卧室内部'],
    bathroomThree:['Bathroom of the third bedroom','Salle de bains de la troisième chambre','ห้องน้ำของห้องนอนที่สาม','Ванная третьей спальни','第三间卧室浴室']
  };
  const languageIndex=()=>({en:0,fr:1,th:2,ru:3,'zh-CN':4}[document.documentElement.lang]??0);
  const captionKeyFor=src=>{
    const match=src.match(/gallery-(\d{2})-[^/]+\.webp/i);
    return match?photoCaptionKeys[Number(match[1])-1]:null;
  };
  const captionFor=(src,index=0)=>{
    const values=galleryCaptionTranslations[captionKeyFor(src)];
    return values?.[languageIndex()]||galleryCaptions[src.split('/').pop()]||`Dream Garden Pool Villa — photo ${index+1}`;
  };
  const galleryNames=['pool-day','pool-evening','bedroom','terrace-dining','pool-night','bedroom-garden','terrace-loungers','garden','bedroom-terrace','pool-front','living-room','terrace-day','pool-blue-hour','pool-night-wide','terrace-evening','terrace-pool','covered-terrace','aerial-pool','kitchen-dining','aerial-villa'];
  const importedPaths=galleryNames.map((name,index)=>`assets/images/gallery/gallery-${String(index+1).padStart(2,'0')}-${name}.webp`);
  const previewPaths=new Set(previews.map(item=>item.dataset.full||item.getAttribute('src')));
  const uniqueImportedPaths=importedPaths.filter(photoPath=>!previewPaths.has(photoPath));
  previews.forEach((item,index)=>{
    const caption=captionFor(item.dataset.full||item.getAttribute('src'),index);
    item.alt=caption;
    item.closest('button')?.setAttribute('aria-label',`Enlarge: ${caption}`);
  });
  const items=[
    ...previews.map((item,index)=>({src:item.dataset.full||item.src,alt:captionFor(item.dataset.full||item.getAttribute('src'),index),trigger:item.closest('button')})),
    ...uniqueImportedPaths.map((src,index)=>({src,alt:captionFor(src,index+previews.length),trigger:null}))
  ];
  if(!modal||!items.length)return;
  const image=modal.querySelector('figure img');
  const caption=modal.querySelector('figcaption');
  const download=modal.querySelector('.gallery-download');
  const counter=document.createElement('div');
  counter.className='gallery-counter';
  counter.setAttribute('aria-live','polite');
  modal.appendChild(counter);
  const openAll=document.getElementById('openGallery');
  let current=0;
  let renderToken=0;
  const refreshGalleryLanguage=()=>{
    const enlargeLabels={en:'Enlarge',fr:'Agrandir',th:'ขยายภาพ',ru:'Увеличить','zh-CN':'放大'};
    previews.forEach((item,index)=>{
      const localized=captionFor(item.dataset.full||item.getAttribute('src'),index);
      item.alt=localized;
      item.closest('button')?.setAttribute('aria-label',`${enlargeLabels[document.documentElement.lang]||enlargeLabels.en}: ${localized}`);
    });
    items.forEach((item,index)=>{item.alt=captionFor(item.src,index)});
    if(modal.classList.contains('open'))show(current);
  };
  document.addEventListener('site-language-change',refreshGalleryLanguage);
  const preloadAdjacent=index=>{
    [-1,1].forEach(offset=>{
      const neighbour=items[(index+offset+items.length)%items.length];
      const preload=new Image();
      preload.decoding='async';
      preload.src=neighbour.src;
      preload.decode?.().catch(()=>{});
    });
  };
  const show=index=>{
    current=(index+items.length)%items.length;
    const token=++renderToken;
    image.classList.add('is-changing');
    image.src=items[current].src;
    const localizedCaption=captionFor(items[current].src,current);
    const photoLabels={en:'Photo',fr:'Photo',th:'รูปภาพ',ru:'Фото','zh-CN':'照片'};
    image.alt=localizedCaption;
    caption.textContent=localizedCaption;
    counter.textContent=`${photoLabels[document.documentElement.lang]||photoLabels.en} ${current+1} / ${items.length}`;
    const reveal=()=>{
      if(token!==renderToken)return;
      requestAnimationFrame(()=>image.classList.remove('is-changing'));
    };
    if(image.complete)reveal();
    else image.addEventListener('load',reveal,{once:true});
    preloadAdjacent(current);
    window.refreshSiteTranslation?.();
    if(download){
      download.href=items[current].src;
      download.download=items[current].src.split('/').pop()||'elena-paradise-villa.jpg';
    }
  };
  const open=index=>{show(index);modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.classList.add('gallery-open');modal.querySelector('.gallery-close').focus()};
  const close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('gallery-open');(items[current].trigger||openAll).focus()};
  previews.forEach((item,index)=>item.closest('button').addEventListener('click',()=>open(index)));
  if(openAll)openAll.addEventListener('click',()=>open(0));
  modal.querySelector('.gallery-close').addEventListener('click',close);
  modal.querySelector('.gallery-prev').addEventListener('click',()=>show(current-1));
  modal.querySelector('.gallery-next').addEventListener('click',()=>show(current+1));
  const figure=modal.querySelector('figure');
  let touchStartX=0;
  let touchStartY=0;
  figure.addEventListener('touchstart',event=>{
    if(event.touches.length!==1)return;
    touchStartX=event.touches[0].clientX;
    touchStartY=event.touches[0].clientY;
  },{passive:true});
  figure.addEventListener('touchend',event=>{
    if(!event.changedTouches.length)return;
    const deltaX=event.changedTouches[0].clientX-touchStartX;
    const deltaY=event.changedTouches[0].clientY-touchStartY;
    if(Math.abs(deltaX)<45||Math.abs(deltaX)<=Math.abs(deltaY)*1.15)return;
    show(current+(deltaX<0?1:-1));
  },{passive:true});
  modal.addEventListener('click',event=>{if(event.target===modal)close()});
  document.addEventListener('site-language-change',()=>{if(modal.classList.contains('open'))show(current)});
  document.addEventListener('keydown',event=>{if(!modal.classList.contains('open'))return;if(event.key==='Escape')close();if(event.key==='ArrowLeft')show(current-1);if(event.key==='ArrowRight')show(current+1)});
})();

// On tablet and mobile, place the practical-information card below the hero.
(function(){
  const hero=document.querySelector('.hero');
  const heroMain=document.querySelector('.hero-main');
  const card=heroMain&&heroMain.querySelector('.glass');
  if(!hero||!heroMain||!card)return;
  const marker=document.createComment('hero-information-card');
  card.before(marker);
  const media=window.matchMedia('(max-width:850px)');
  const placeCard=()=>{
    if(media.matches){
      hero.after(card);
      card.classList.add('glass-detached');
    }else{
      marker.after(card);
      card.classList.remove('glass-detached');
    }
  };
  placeCard();
  if(media.addEventListener)media.addEventListener('change',placeCard);
  else media.addListener(placeCard);
})();

// Play the Rawai video only while its block is visible.
(function(){
  const video=document.querySelector('.rawai-direct-video');
  if(!video)return;
  let requested=false;
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting&&entry.intersectionRatio>=0.35){
        if(!requested){
          requested=true;
          hydrateVideoSources(video);
        }
        if(video.readyState>=2)video.play().catch(()=>{});
        else video.addEventListener('canplay',()=>video.play().catch(()=>{}),{once:true});
      }else{
        video.pause();
      }
    });
  },{threshold:[0,.35,.75]});
  observer.observe(video);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)video.pause()});
})();

// Selected services pop-ups, sourced from the provided guest-guide project.
(function(){
  const modal=document.getElementById('serviceModal');
  const grid=document.getElementById('serviceModalGrid');
  const title=document.getElementById('serviceModalTitle');
  const closeButton=document.getElementById('serviceModalClose');
  if(!modal||!grid||!title||!closeButton)return;
  const kohDescriptions={
    fr:'Koh Massage crée des produits de bien-être au CBD et se spécialise dans les expériences de massage premium à domicile. Découvrez le menu en ligne.',
    en:'Koh Massage crafts CBD wellness products and specializes in premium at-home massage experiences. Discover the menu online.',
    th:'Koh Massage ผลิตผลิตภัณฑ์เพื่อสุขภาพจาก CBD และเชี่ยวชาญด้านประสบการณ์นวดระดับพรีเมียมถึงที่พัก ดูเมนูออนไลน์',
    ru:'Koh Massage производит оздоровительную продукцию с CBD и специализируется на премиальном массаже на дому. Ознакомьтесь с меню онлайн.',
    'zh-CN':'Koh Massage 专注于 CBD 健康产品，并提供高品质上门按摩体验。在线查看服务菜单。'
  };
  const kohDescription=()=>kohDescriptions[document.documentElement.lang]||kohDescriptions.en;
  const catalog={
    restaurants:{title:'Restaurants',items:[
      ['Rawai Seafood Market','Seafood market and beachfront restaurants','assets/images/partners/partner-07-abd90aa194ef.webp','', 'https://maps.app.goo.gl/5EkqRgpVwc4kAxXeA'],
      ['Costa Grill Restaurant','French & Italian cuisine, steaks, pizza and seafood','assets/images/partners/partner-08-88ab7a37225a.webp','https://wa.me/66918741184','https://maps.app.goo.gl/XPKujwdZAEnCfX9y6'],
      ['Zen Eat Restaurant','French semi-gastronomic restaurant','assets/images/partners/partner-09-8007ace5f3bc.webp','https://wa.me/66643572979','https://maps.app.goo.gl/3RQpjBep64AvTyev9'],
      ['Happy Jack Restaurant','Gastro bar','assets/images/partners/partner-10-c83ffa2bcc73.webp','https://wa.me/66929656207','https://maps.app.goo.gl/CZXnxJ9Cgh13kzir6'],
      ['Groov Restaurant','Gastro bar','assets/images/partners/partner-11-d2da1dbea443.webp','https://wa.me/66986863787','https://maps.app.goo.gl/VDT5AZLd7P4BcivN8'],
      ['Gusto Restaurant','Italian restaurant','assets/images/partners/partner-12-5519ef857252.webp','https://wa.me/66625430885','https://maps.app.goo.gl/62t2ZijziHXBWCSy7'],
      ['Boost','Healthy breakfast and lunch','assets/images/partners/partner-13-6b07cd0cbb13.webp','https://wa.me/66652649792','https://maps.app.goo.gl/o2DWNXPydfDJHrdL9'],
      ['Pure Prep','Healthy food','assets/images/partners/partner-14-3dbea95c144e.webp','https://wa.me/66952604608','https://maps.app.goo.gl/me9FXfC7vFzxqac87'],
      ['Lucha Cantina','Mexican restaurant','assets/images/partners/partner-15-4a2d064fe017.webp','https://wa.me/66839798906','https://maps.app.goo.gl/AyBHesVEAHDMkmA8A'],
      ['Crème Café','Wine shop with home delivery','assets/images/partners/partner-16-4ca756ba1f3f.webp','https://wa.me/66806545718','https://www.google.com/maps/search/?api=1&query=Cr%C3%A8me%20Caf%C3%A9%20Rawai%2035%2F32%20Moo%201%20Phuket']
    ]},
    spa:{title:'Spa & massages',items:[
      ['Ton Mai Spa','Spa, sauna, pool, massages, restaurant and bar','assets/images/partners/partner-17-2631d458d7ec.webp','https://wa.me/66631175211','https://maps.app.goo.gl/3wo3fLe6bm9C2T7x8'],
      ['Water Lily Spa','Spa, sauna, pool, massages, restaurant and bar','assets/images/partners/partner-18-1f34277443bf.webp','https://wa.me/66838389059','https://maps.app.goo.gl/cX2wnQJCtd8AgM3XA'],
      ['Mermaids Massage','Massage at the shop or directly at the villa','assets/images/partners/partner-19-fd8df8f1e487.webp',['https://wa.me/66801926595','https://wa.me/66993270737'],'https://maps.app.goo.gl/5ANSmLxKn1AUWWiQ7'],
      ['Koh Massage','CBD massage at home','assets/images/partners/partner-20-d6b13eba047c.webp','https://wa.me/66923690809','https://www.kohmassage.com']
    ]},
    bars:{title:'Bars & nightlife',items:[
      ['Gilbis Plaza','Bars and nightlife venue','assets/images/partners/partner-22-a5b635b2dace.webp','','https://www.google.com/maps/search/?api=1&query=Gilbis%20Plaza%20Saiyuan%20Road%20Rawai%20Phuket'],
      ['Larva Bar','Local bar','assets/images/partners/partner-23-b1f3499bd0a0.webp','','https://www.google.com/maps/search/?api=1&query=Larva%20Bar%20Soi%20Saiyuan%20Rawai%20Phuket'],
      ["The Laguna Night's Club",'Nightclub and bars','assets/images/partners/partner-24-72a75c9bbc06.webp','','https://www.google.com/maps/search/?api=1&query=The%20Laguna%20Night%27s%20Club%20Rawai%20Phuket']
    ]},
    motorbikes:{title:'Motorbikes for rent',items:[
      ["Min's Club Motorbikes",'Scooter and motorbike rental','assets/images/partners/partner-25-485ba6400a41.webp','https://wa.me/66985816675','https://www.google.com/maps/search/?api=1&query=Min%27s%20Club%20Phuket%2025%2F95%20Moo%201%20Rawai'],
      ['La Calle Motorbikes','Scooter rental','assets/images/partners/partner-26-13a9fe603927.webp','https://wa.me/66840485661','https://www.google.com/maps/place/La+Calle+Rawai+motorbike+for+rent/@7.7926468,98.3252577,17z'],
      ['Loïc Motorbikes','Motorbike rental','assets/images/partners/partner-04-a225f537c952.webp','','https://www.google.com/maps/search/?api=1&query=Lo%C3%AFc%20Motorbikes%20Rawai%20Phuket']
    ]}
  };
  let opener=null;
  const close=()=>{modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('service-modal-open');opener?.focus()};
  const open=(key,button)=>{
    const category=catalog[key];
    if(!category)return;
    opener=button;
    title.textContent=category.title;
    grid.innerHTML=category.items.map(([name,description,image,whatsapp,map])=>{const whatsappLinks=(Array.isArray(whatsapp)?whatsapp:[whatsapp]).filter(Boolean);const isKoh=name==='Koh Massage';return `<article class="service-result"><img src="${image}" alt="${name}" loading="lazy"><div><h3>${name}</h3><p${isKoh?' class="notranslate" translate="no" data-localized-service="koh"':''}>${isKoh?kohDescription():description}</p><div class="service-result-actions">${whatsappLinks.map((url,index)=>`<a href="${url}" target="_blank" rel="noopener noreferrer">WhatsApp${whatsappLinks.length>1?` ${index+1}`:''}</a>`).join('')}${map?`<a href="${map}" target="_blank" rel="noopener noreferrer">${map.includes('kohmassage.com')?'Website':'Google Maps'}</a>`:''}</div></div></article>`}).join('');
    window.refreshSiteTranslation?.();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('service-modal-open');
    closeButton.focus();
  };
  document.querySelectorAll('[data-service-category]').forEach(button=>button.addEventListener('click',()=>open(button.dataset.serviceCategory,button)));
  closeButton.addEventListener('click',close);
  modal.addEventListener('click',event=>{if(event.target===modal)close()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&modal.classList.contains('open'))close()});
  document.addEventListener('site-language-change',()=>{const description=grid.querySelector('[data-localized-service="koh"]');if(description)description.textContent=kohDescription()});
})();

// Reliable first-party language selector using the local translation dictionaries.
(function(){
  const selector=document.querySelector('.language-selector');
  const toggle=document.getElementById('languageToggle');
  const menu=document.getElementById('languageMenu');
  const current=document.getElementById('languageCurrent');
  const select=document.getElementById('languageSelect');
  const maps=window.DG_TRANSLATIONS;
  if(!selector||!toggle||!menu||!current||!select||!maps)return;
  const buttons=[...menu.querySelectorAll('[data-language]')];
  const names={fr:'Français',en:'English',th:'ไทย',ru:'Русский','zh-CN':'中文'};
  const supported=Object.keys(names);
  const originalText=new WeakMap();
  const originalAttributes=new WeakMap();
  let activeLanguage=localStorage.getItem('elenaLanguage')||'en';
  if(!supported.includes(activeLanguage))activeLanguage='en';

  const dictionary=language=>maps[language==='zh-CN'?'zh':language]||maps.en;
  const blocked=node=>node.parentElement?.closest('script,style,noscript,.notranslate,[translate="no"]');
  const translateRoot=(root=document.body)=>{
    const words=dictionary(activeLanguage);
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())){
      if(blocked(node))continue;
      if(!originalText.has(node))originalText.set(node,node.nodeValue);
      const source=originalText.get(node);
      const key=source.trim();
      const translated=words[key];
      node.nodeValue=translated?source.replace(key,translated):source;
    }
    root.querySelectorAll('[alt],[title],[aria-label]').forEach(element=>{
      if(element.closest('.notranslate,[translate="no"]'))return;
      if(!originalAttributes.has(element)){
        const saved={};
        ['alt','title','aria-label'].forEach(name=>{if(element.hasAttribute(name))saved[name]=element.getAttribute(name)});
        originalAttributes.set(element,saved);
      }
      const saved=originalAttributes.get(element);
      Object.entries(saved).forEach(([name,source])=>element.setAttribute(name,words[source]||source));
    });
  };
  const sync=()=>{
    const code=activeLanguage==='zh-CN'?'ZH':activeLanguage.toUpperCase();
    current.textContent=code+' · '+names[activeLanguage];
    current.dataset.code=code;
    select.value=activeLanguage;
    buttons.forEach(button=>{
      const active=button.dataset.language===activeLanguage;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-selected',String(active));
    });
    document.documentElement.lang=activeLanguage;
  };
  const apply=language=>{
    activeLanguage=language;
    localStorage.setItem('elenaLanguage',language);
    sync();
    translateRoot();
    document.dispatchEvent(new CustomEvent('site-language-change',{detail:{language}}));
  };
  const close=()=>{menu.hidden=true;selector.classList.remove('is-open');toggle.setAttribute('aria-expanded','false')};
  window.refreshSiteTranslation=()=>translateRoot();
  sync();
  translateRoot();
  toggle.addEventListener('click',()=>{
    const opening=menu.hidden;
    menu.hidden=!opening;
    selector.classList.toggle('is-open',opening);
    toggle.setAttribute('aria-expanded',String(opening));
    if(opening)buttons.find(button=>button.classList.contains('is-active'))?.focus();
  });
  buttons.forEach(button=>button.addEventListener('click',()=>{apply(button.dataset.language);close();toggle.focus()}));
  menu.addEventListener('keydown',event=>{
    if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
    event.preventDefault();
    const focused=Math.max(0,buttons.indexOf(document.activeElement));
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:(focused+(event.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;
    buttons[next].focus();
  });
  document.addEventListener('click',event=>{if(!selector.contains(event.target))close()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!menu.hidden){close();toggle.focus()}});
})();
