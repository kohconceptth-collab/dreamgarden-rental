
const PARTNERS = {"restaurants": {"title": "Restaurants", "items": [["Rawai Seafood Market","Seafood market and beachfront restaurants","assets/images/partners/partner-07-abd90aa194ef.jpg"],["Costa Grill Restaurant","French & Italian cuisine, steaks, pizza and seafood","assets/images/partners/partner-08-88ab7a37225a.jpg"],["Zen Eat Restaurant","French semi-gastronomic restaurant","assets/images/partners/partner-09-8007ace5f3bc.jpg"],["Happy Jack Restaurant","Gastro bar","assets/images/partners/partner-10-c83ffa2bcc73.jpg"],["Groov Restaurant","Gastro bar","assets/images/partners/partner-11-d2da1dbea443.jpg"],["Gusto Restaurant","Italian restaurant","assets/images/partners/partner-12-5519ef857252.jpg"],["Boost","Healthy breakfast and lunch","assets/images/partners/partner-13-6b07cd0cbb13.jpg"],["Pure Prep","Healthy food","assets/images/partners/partner-14-3dbea95c144e.jpg"],["Lucha Cantina","Mexican restaurant","assets/images/partners/partner-15-4a2d064fe017.jpg"],["Crème Café","Wine shop with home delivery","assets/images/partners/partner-16-4ca756ba1f3f.jpg"]]}, "spa": {"title": "Spa, sauna & massages", "items": [["Ton Mai Spa","Spa, sauna, pool, massages, restaurant and bar","assets/images/partners/partner-17-2631d458d7ec.jpg"], ["Water Lily Spa","Spa, sauna, pool, massages, restaurant and bar","assets/images/partners/partner-18-1f34277443bf.jpg"], ["Mermaids Massage","Massage at the shop or directly at the villa","assets/images/partners/partner-19-fd8df8f1e487.jpg"], ["Koh Massage","CBD massage at home","assets/images/partners/partner-20-d6b13eba047c.jpg","assets/images/partners/partner-21-24968f8b6584.jpg"]]}, "bars": {"title": "Bars & nightlife", "items": [["Gilbis Plaza", "Bars and nightlife venue", "assets/images/partners/partner-22-a5b635b2dace.jpg"], ["Larva Bar", "Local bar", "assets/images/partners/partner-23-b1f3499bd0a0.jpg"], ["The Laguna Night's Club", "Nightclub and bars", "assets/images/partners/partner-24-72a75c9bbc06.png"]]}, "scooter": {"title": "Motorbikes for rent", "items": [["Min's Club Motorbikes", "Scooter and motorbike rental", "assets/images/partners/partner-25-485ba6400a41.jpg"], ["La Calle Motorbikes", "Scooter rental", "assets/images/partners/partner-26-13a9fe603927.jpg"], ["Lo\u00efc Motorbikes", "Motorbike rental"]]}, "beaches": {"title": "Beaches", "items": [["Nai Harn Beach", "Popular beach close to Rawai"], ["Nui Beach", "Small scenic beach"], ["Yanui Beach", "Great for snorkeling and kayaking"], ["Kata Beach", "Family-friendly west coast beach"], ["Karon Beach", "Long sandy beach"], ["Patong Beach", "Busy beach and nightlife area"], ["Kamala Beach", "Relaxed west coast beach"], ["Surin Beach", "Beautiful clear-water beach"], ["Bang Tao Beach", "Long beach with beach clubs"]]}, "activities": {"title": "Things to do", "items": [["Private boat tours", "Phi Phi Islands and nearby islands"], ["Snorkeling experiences", "Coral reefs and island trips"], ["Elephant sanctuaries", "Ethical elephant experiences"], ["Beach clubs", "Relaxing day venues by the sea"], ["Sunset cruises", "Evening boat trips"], ["Thai cooking classes", "Learn local recipes"], ["ATV & jungle tours", "Adventure tours around Phuket"]]}};
const PARTNER_CONTACTS = {
  "Rawai Seafood Market": {map:"https://maps.app.goo.gl/5EkqRgpVwc4kAxXeA"},
  "Costa Grill Restaurant": {whatsapp:"https://wa.me/66918741184", map:"https://maps.app.goo.gl/XPKujwdZAEnCfX9y6"},
  "Zen Eat Restaurant": {whatsapp:"https://wa.me/66643572979", map:"https://maps.app.goo.gl/3RQpjBep64AvTyev9"},
  "Happy Jack Restaurant": {whatsapp:"https://wa.me/66929656207", map:"https://maps.app.goo.gl/CZXnxJ9Cgh13kzir6"},
  "Groov Restaurant": {whatsapp:"https://wa.me/66986863787", map:"https://maps.app.goo.gl/VDT5AZLd7P4BcivN8"},
  "Gusto Restaurant": {whatsapp:"https://wa.me/66625430885", map:"https://maps.app.goo.gl/62t2ZijziHXBWCSy7"},
  "Boost": {whatsapp:"https://wa.me/66652649792", map:"https://maps.app.goo.gl/o2DWNXPydfDJHrdL9"},
  "Pure Prep": {whatsapp:"https://wa.me/66952604608", map:"https://maps.app.goo.gl/me9FXfC7vFzxqac87"},
  "Lucha Cantina": {whatsapp:"https://wa.me/66839798906", map:"https://maps.app.goo.gl/AyBHesVEAHDMkmA8A"},
  "Ton Mai Spa": {whatsapp:"https://wa.me/66631175211", map:"https://maps.app.goo.gl/3wo3fLe6bm9C2T7x8"},
  "Water Lily Spa": {whatsapp:"https://wa.me/66838389059", map:"https://maps.app.goo.gl/cX2wnQJCtd8AgM3XA"},
  "Mermaids Massage": {map:"https://maps.app.goo.gl/5ANSmLxKn1AUWWiQ7"},
  "Koh Massage": {whatsapp:"https://wa.me/66923690809", map:"https://www.google.com/maps/search/?api=1&query=Koh%20Massage%20Rawai%20Phuket%20%2B66%2092%20369%200809"},
  "Crème Café": {whatsapp:"https://wa.me/66806545718", map:"https://www.google.com/maps/search/?api=1&query=Cr%C3%A8me%20Caf%C3%A9%20Rawai%2035%2F32%20Moo%201%20Phuket"},
  "Gilbis Plaza": {map:"https://www.google.com/maps/search/?api=1&query=Gilbis%20Plaza%20Saiyuan%20Road%20Rawai%20Phuket"},
  "Larva Bar": {whatsapp:"https://wa.me/31643573765", map:"https://www.google.com/maps/search/?api=1&query=Larva%20Bar%20Soi%20Saiyuan%20Rawai%20Phuket"},
  "The Laguna Night's Club": {map:"https://www.google.com/maps/search/?api=1&query=The%20Laguna%20Night%27s%20Club%20Rawai%20Phuket"},
  "Min's Club Motorbikes": {whatsapp:"https://wa.me/66985816675", map:"https://www.google.com/maps/search/?api=1&query=Min%27s%20Club%20Phuket%2025%2F95%20Moo%201%20Rawai"},
  "La Calle Motorbikes": {map:"https://www.google.com/maps/place/La+Calle+Rawai+motorbike+for+rent/@7.7926468,98.3252577,17z/data=!3m1!4b1!4m6!3m5!1s0x30502f2e1b532efb:0x660496bf6088489a!8m2!3d7.7926468!4d98.3252577!16s%2Fg%2F11t1vcw61j"},
  "Loïc Motorbikes": {map:"https://www.google.com/maps/search/?api=1&query=Lo%C3%AFc%20Motorbikes%20Rawai%20Phuket"}
};
let partnerCarouselKey='restaurants', partnerCurrent=0, partnerVisualPosition=0, partnerStartX=0, partnerStartPosition=0, partnerDragging=false, partnerVelocity=0, partnerLastX=0, partnerLastTime=0, partnerAnimationFrame=null;
const partnerModal=document.getElementById('partnerModal'), partnerStage=document.getElementById('partnerStage'), partnerOrbit=document.getElementById('partnerOrbit'), partnerDots=document.getElementById('partnerDots');
const partnerName=document.getElementById('partnerName'), partnerDescription=document.getElementById('partnerDescription'), partnerWhatsapp=document.getElementById('partnerWhatsapp'), partnerMap=document.getElementById('partnerMap');
const partnerBgA=document.getElementById('partnerBgA'),partnerBgB=document.getElementById('partnerBgB'),partnerInfo=document.querySelector('.partner-info');let partnerBgFront=partnerBgA,partnerBgBack=partnerBgB,partnerLastInfoIndex=-1,partnerSnapTimer=null;
function partnerItems(){return PARTNERS[partnerCarouselKey]?.items||[]}
function partnerWrap(i){const n=partnerItems().length;return n?((i%n)+n)%n:0}
function partnerOffset(index,pos=partnerVisualPosition){const n=partnerItems().length;let o=index-pos;while(o>n/2)o-=n;while(o<-n/2)o+=n;return o}
function partnerRender(){const items=[...partnerOrbit.children],n=items.length;if(!n)return;const mobile=innerWidth<=720,radiusX=mobile?Math.min(innerWidth*.34,145):240,radiusY=mobile?34:46;items.forEach((item,index)=>{const offset=partnerOffset(index),angle=offset*(Math.PI*2/n),x=Math.sin(angle)*radiusX,depth=Math.cos(angle),y=(1-depth)*radiusY-8,scale=.62+((depth+1)/2)*.38,opacity=.25+((depth+1)/2)*.75,blur=Math.max(0,(1-depth)*1.6),z=Math.round((depth+1)*100);item.style.transform=`translate3d(${x}px,${y}px,0) scale(${scale})`;item.style.opacity=opacity;item.style.filter=`blur(${blur}px) brightness(${.68+((depth+1)/2)*.32})`;item.style.zIndex=z;item.classList.toggle('active',index===partnerCurrent&&Math.abs(offset)<.12)})}
function partnerUpdateBackground(src){if(!src)return;partnerBgBack.style.backgroundImage=`url("${src}")`;partnerBgBack.classList.add('active');partnerBgFront.classList.remove('active');const old=partnerBgFront;partnerBgFront=partnerBgBack;partnerBgBack=old;}
function partnerUpdateInfo(){const item=partnerItems()[partnerCurrent];if(!item)return;if(partnerLastInfoIndex!==partnerCurrent){partnerLastInfoIndex=partnerCurrent;const visibleCard=partnerOrbit.children[partnerCurrent]?.querySelector('img');partnerUpdateBackground(item[3]||item[2]||visibleCard?.src||'');partnerInfo.classList.remove('is-changing');void partnerInfo.offsetWidth;partnerInfo.classList.add('is-changing')}partnerName.textContent=item[0];partnerDescription.textContent=item[1];const contact=PARTNER_CONTACTS[item[0]]||{};const map=contact.map||`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item[0]+' Phuket Thailand')}`;partnerWhatsapp.hidden=!contact.whatsapp;if(contact.whatsapp)partnerWhatsapp.href=contact.whatsapp;else partnerWhatsapp.removeAttribute('href');partnerMap.href=map;[...partnerDots.children].forEach((dot,i)=>dot.classList.toggle('active',i===partnerCurrent))}
function partnerBuild(){partnerOrbit.innerHTML='';partnerDots.innerHTML='';const categoryCard=document.querySelector(`[onclick="openPartner('${partnerCarouselKey}')"] img`);const fallbackImage=categoryCard?.src||'';partnerItems().forEach((item,index)=>{const card=document.createElement('div');card.className='partner-orbit-item';card.innerHTML=`<img src="${item[2]||fallbackImage}" alt="${item[0]}" loading="eager">`;partnerOrbit.appendChild(card);const dot=document.createElement('button');dot.type='button';dot.className='partner-dot';dot.setAttribute('aria-label',`Select ${item[0]}`);dot.onclick=()=>partnerSelect(index,true);partnerDots.appendChild(dot)});partnerRender();partnerUpdateInfo()}
function partnerAnimateTo(target){cancelAnimationFrame(partnerAnimationFrame);const start=partnerVisualPosition,n=partnerItems().length;let delta=target-start;while(delta>n/2)delta-=n;while(delta<-n/2)delta+=n;const t0=performance.now(),duration=300;function tick(now){const p=Math.min(1,(now-t0)/duration),e=1-Math.pow(1-p,3);partnerVisualPosition=start+delta*e;partnerCurrent=partnerWrap(Math.round(partnerVisualPosition));partnerRender();partnerUpdateInfo();if(p<1)partnerAnimationFrame=requestAnimationFrame(tick)}partnerAnimationFrame=requestAnimationFrame(tick)}
function partnerSelect(index,animated=false){const wrapped=partnerWrap(index);if(animated){let target=wrapped,n=partnerItems().length;while(target-partnerVisualPosition>n/2)target-=n;while(target-partnerVisualPosition<-n/2)target+=n;partnerAnimateTo(target)}else{partnerVisualPosition=wrapped;partnerCurrent=wrapped;partnerRender();partnerUpdateInfo()}}
function openPartner(key){if(!PARTNERS[key])return;partnerCarouselKey=key;partnerCurrent=0;partnerVisualPosition=0;partnerLastInfoIndex=-1;partnerBgA.classList.remove('active');partnerBgB.classList.remove('active');partnerBgA.style.backgroundImage='';partnerBgB.style.backgroundImage='';partnerBgFront=partnerBgA;partnerBgBack=partnerBgB;document.getElementById('modalTitle').textContent=key==='restaurants'?'Discover our hand-picked restaurants around the villa':PARTNERS[key].title;partnerBuild();partnerModal.classList.add('open');partnerModal.setAttribute('aria-hidden','false');document.body.classList.add('partner-modal-open');document.body.style.overflow='hidden'}
function closePartner(){partnerModal.classList.remove('open');partnerModal.setAttribute('aria-hidden','true');document.body.classList.remove('partner-modal-open');document.body.style.overflow=''}
function closeModal(e){if(e.target===partnerModal)closePartner()}
document.getElementById('partnerModalClose').addEventListener('click',closePartner);partnerModal.addEventListener('click',closeModal);
partnerStage.addEventListener('pointerdown',e=>{cancelAnimationFrame(partnerAnimationFrame);partnerDragging=true;partnerStartX=partnerLastX=e.clientX;partnerLastTime=performance.now();partnerStartPosition=partnerVisualPosition;partnerVelocity=0;partnerStage.classList.add('dragging');partnerStage.setPointerCapture(e.pointerId)});
partnerStage.addEventListener('pointermove',e=>{if(!partnerDragging)return;const now=performance.now(),dx=e.clientX-partnerLastX,dt=Math.max(8,now-partnerLastTime);partnerVelocity=dx/dt;partnerLastX=e.clientX;partnerLastTime=now;partnerVisualPosition=partnerStartPosition-(e.clientX-partnerStartX)/195;partnerCurrent=partnerWrap(Math.round(partnerVisualPosition));partnerRender();partnerUpdateInfo()});
function partnerMagneticSnap(){clearTimeout(partnerSnapTimer);partnerSnapTimer=setTimeout(()=>{const target=Math.round(partnerVisualPosition);partnerAnimateTo(target)},45)}
function partnerInertia(v){cancelAnimationFrame(partnerAnimationFrame);let spin=-v*.050,last=performance.now();function tick(now){const dt=Math.min(32,now-last);last=now;partnerVisualPosition+=spin*dt;partnerCurrent=partnerWrap(Math.round(partnerVisualPosition));partnerRender();partnerUpdateInfo();spin*=Math.pow(.955,dt/16.67);if(Math.abs(spin)>.00010){partnerAnimationFrame=requestAnimationFrame(tick)}else{partnerMagneticSnap()}}if(Math.abs(spin)>.00010)partnerAnimationFrame=requestAnimationFrame(tick);else partnerMagneticSnap()}
function partnerFinish(e){if(!partnerDragging)return;partnerDragging=false;partnerStage.classList.remove('dragging');try{partnerStage.releasePointerCapture(e.pointerId)}catch(_e){}partnerInertia(partnerVelocity)}
partnerStage.addEventListener('pointerup',partnerFinish);partnerStage.addEventListener('pointercancel',partnerFinish);window.addEventListener('resize',partnerRender,{passive:true});

function openVideo(){document.getElementById('videoModal').classList.add('open');document.body.style.overflow='hidden'}
function closeVideo(e){if(!e || e.target.id==='videoModal' || e.currentTarget===e.target){document.getElementById('videoModal').classList.remove('open');document.body.style.overflow=''}}
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closePartner();closeVideo();}});

const qrLightbox=document.getElementById('qrLightbox');
const qrLightboxImage=document.getElementById('qrLightboxImage');
const qrLightboxClose=document.getElementById('qrLightboxClose');
let qrLightboxLastFocus=null;
function openQrLightbox(trigger){
  const source=trigger.tagName==='IMG'?trigger:trigger.querySelector('img');
  if(!source)return;
  qrLightboxLastFocus=trigger;
  qrLightboxImage.src=source.src;
  qrLightboxImage.alt=source.alt;
  qrLightboxImage.classList.toggle('is-wifi',trigger.dataset.qrZoom==='wifi');
  qrLightbox.classList.add('is-open');
  qrLightbox.setAttribute('aria-hidden','false');
  document.body.classList.add('qr-lightbox-open');
  qrLightboxClose.focus();
}
function closeQrLightbox(){
  if(!qrLightbox.classList.contains('is-open'))return;
  qrLightbox.classList.remove('is-open');
  qrLightbox.setAttribute('aria-hidden','true');
  document.body.classList.remove('qr-lightbox-open');
  qrLightboxLastFocus?.focus();
}
document.querySelectorAll('[data-qr-zoom]').forEach(trigger=>{
  trigger.addEventListener('click',()=>openQrLightbox(trigger));
  trigger.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();openQrLightbox(trigger)}});
});
qrLightboxClose.addEventListener('click',closeQrLightbox);
qrLightbox.addEventListener('click',event=>{if(event.target===qrLightbox)closeQrLightbox()});
document.addEventListener('keydown',event=>{if(event.key==='Escape')closeQrLightbox()});

const GALLERY_PHOTOS = [
  {src:'assets/images/gallery/gallery-01-pool-day.jpg',category:'Piscine',alt:'Piscine de Dream Garden Pool Villa en journée'},
  {src:'assets/images/gallery/gallery-02-pool-evening.jpg',category:'Piscine',alt:'Piscine et villa à la tombée du jour'},
  {src:'assets/images/gallery/gallery-03-bedroom.jpg',category:'Chambres',alt:'Chambre double lumineuse'},
  {src:'assets/images/gallery/gallery-04-terrace-dining.jpg',category:'Terrasse',alt:'Terrasse couverte avec espace repas'},
  {src:'assets/images/gallery/gallery-05-pool-night.jpg',category:'Piscine',alt:'Piscine illuminée de nuit'},
  {src:'assets/images/gallery/gallery-06-bedroom-garden.jpg',category:'Chambres',alt:'Chambre double ouverte sur le jardin'},
  {src:'assets/images/gallery/gallery-07-terrace-loungers.jpg',category:'Terrasse',alt:'Terrasse avec transats au bord de la piscine'},
  {src:'assets/images/gallery/gallery-08-garden.jpg',category:'Jardin',alt:'Jardin tropical au centre de la villa'},
  {src:'assets/images/gallery/gallery-09-bedroom-terrace.jpg',category:'Chambres',alt:'Chambre lumineuse donnant sur la terrasse'},
  {src:'assets/images/gallery/gallery-10-pool-front.jpg',category:'Piscine',alt:'Vue frontale sur la piscine privée'},
  {src:'assets/images/gallery/gallery-11-living-room.jpg',category:'Salon',alt:'Salon ouvert et espace repas'},
  {src:'assets/images/gallery/gallery-12-terrace-day.jpg',category:'Terrasse',alt:'Grande terrasse ensoleillée avec transats'},
  {src:'assets/images/gallery/gallery-13-pool-blue-hour.jpg',category:'Piscine',alt:'Piscine à l’heure bleue'},
  {src:'assets/images/gallery/gallery-14-pool-night-wide.jpg',category:'Piscine',alt:'Vue panoramique de la piscine de nuit'},
  {src:'assets/images/gallery/gallery-15-terrace-evening.jpg',category:'Terrasse',alt:'Terrasse et piscine en soirée'},
  {src:'assets/images/gallery/gallery-16-terrace-pool.jpg',category:'Terrasse',alt:'Transats sur la terrasse au bord de la piscine'},
  {src:'assets/images/gallery/gallery-17-covered-terrace.jpg',category:'Terrasse',alt:'Espace repas couvert face à la piscine'},
  {src:'assets/images/gallery/gallery-18-aerial-pool.jpg',category:'Extérieur',alt:'Vue aérienne de la piscine et de la villa'},
  {src:'assets/images/gallery/gallery-19-kitchen-dining.jpg',category:'Cuisine',alt:'Cuisine équipée et table dressée'},
  {src:'assets/images/gallery/gallery-20-aerial-villa.jpg',category:'Extérieur',alt:'Vue aérienne de Dream Garden Pool Villa'}
];
const galleryPreview=document.getElementById('galleryPreview');
const galleryEmpty=document.getElementById('galleryEmpty');
const galleryLightbox=document.getElementById('galleryLightbox');
const galleryLightboxImage=document.getElementById('galleryLightboxImage');
const galleryCounter=document.getElementById('galleryCounter');
const galleryCaption=document.getElementById('galleryCaption');
let galleryFilter='Tout';
let galleryVisiblePhotos=[...GALLERY_PHOTOS];
let galleryIndex=0;
let galleryLastFocus=null;
let galleryTouchStartX=0;
let galleryTouchStartY=0;
let gallerySwipePointer=null;

function renderGalleryPreview(){
  galleryVisiblePhotos=galleryFilter==='Tout'?[...GALLERY_PHOTOS]:GALLERY_PHOTOS.filter(photo=>photo.category===galleryFilter);
  galleryPreview.classList.add('is-changing');
  window.setTimeout(()=>{
    galleryPreview.innerHTML=galleryVisiblePhotos.slice(0,5).map((photo,index)=>`
      <button class="photo-gallery__photo${index===0?' photo-gallery__photo--main':''}" type="button" data-gallery-index="${index}" aria-label="Agrandir la photo ${index+1}">
        <img src="${photo.src}" alt="${photo.alt}" ${index===0?'':'loading="lazy"'}/>
      </button>`).join('');
    galleryPreview.hidden=galleryVisiblePhotos.length===0;
    galleryEmpty.hidden=galleryVisiblePhotos.length!==0;
    galleryPreview.classList.remove('is-changing');
    document.getElementById('galleryShowAll').innerHTML=`<i class="fa-regular fa-images"></i> Voir toutes les photos (${galleryVisiblePhotos.length})`;
  },160);
}
function updateGalleryLightbox(){
  const photo=galleryVisiblePhotos[galleryIndex];
  if(!photo)return;
  galleryLightboxImage.classList.remove('is-switching');
  void galleryLightboxImage.offsetWidth;
  galleryLightboxImage.src=photo.src;
  galleryLightboxImage.alt=photo.alt;
  galleryLightboxImage.classList.add('is-switching');
  galleryCounter.textContent=`${galleryIndex+1} / ${galleryVisiblePhotos.length}`;
  galleryCaption.textContent=photo.category;
}
function openGallery(index=0){
  if(!galleryVisiblePhotos.length)return;
  galleryLastFocus=document.activeElement;
  galleryIndex=Math.max(0,Math.min(index,galleryVisiblePhotos.length-1));
  updateGalleryLightbox();
  galleryLightbox.classList.add('is-open');
  galleryLightbox.setAttribute('aria-hidden','false');
  document.body.classList.add('gallery-open');
  document.getElementById('galleryClose').focus();
}
function closeGallery(){
  galleryLightbox.classList.remove('is-open');
  galleryLightbox.setAttribute('aria-hidden','true');
  document.body.classList.remove('gallery-open');
  if(galleryLastFocus)galleryLastFocus.focus();
}
function moveGallery(direction){
  galleryIndex=(galleryIndex+direction+galleryVisiblePhotos.length)%galleryVisiblePhotos.length;
  updateGalleryLightbox();
}
document.querySelectorAll('[data-gallery-filter]').forEach(button=>{
  button.addEventListener('click',()=>{
    galleryFilter=button.dataset.galleryFilter;
    document.querySelectorAll('[data-gallery-filter]').forEach(item=>{
      const active=item===button;
      item.classList.toggle('is-active',active);
      item.setAttribute('aria-pressed',String(active));
    });
    button.scrollIntoView({behavior:'smooth',block:'nearest',inline:'center'});
    renderGalleryPreview();
  });
});
galleryPreview.addEventListener('click',event=>{
  const button=event.target.closest('[data-gallery-index]');
  if(button)openGallery(Number(button.dataset.galleryIndex));
});
document.getElementById('galleryShowAll').addEventListener('click',()=>openGallery(0));
document.getElementById('galleryClose').addEventListener('click',closeGallery);
document.getElementById('galleryPrev').addEventListener('click',()=>moveGallery(-1));
document.getElementById('galleryNext').addEventListener('click',()=>moveGallery(1));
galleryLightbox.addEventListener('click',event=>{if(event.target===galleryLightbox)closeGallery()});
function finishGallerySwipe(distanceX,distanceY){
  galleryLightboxImage.style.transform='';
  if(Math.abs(distanceX)>50&&Math.abs(distanceX)>Math.abs(distanceY)*1.15){
    moveGallery(distanceX<0?1:-1);
  }
}
if('PointerEvent' in window){
  galleryLightbox.addEventListener('pointerdown',event=>{
    if(event.pointerType==='mouse'||event.target.closest('button'))return;
    gallerySwipePointer=event.pointerId;
    galleryTouchStartX=event.clientX;
    galleryTouchStartY=event.clientY;
    galleryLightbox.setPointerCapture(event.pointerId);
  });
  galleryLightbox.addEventListener('pointermove',event=>{
    if(event.pointerId!==gallerySwipePointer)return;
    const distanceX=event.clientX-galleryTouchStartX;
    const distanceY=event.clientY-galleryTouchStartY;
    if(Math.abs(distanceX)>Math.abs(distanceY)){
      galleryLightboxImage.style.transform=`translateX(${Math.max(-90,Math.min(90,distanceX*.35))}px) scale(.99)`;
    }
  });
  galleryLightbox.addEventListener('pointerup',event=>{
    if(event.pointerId!==gallerySwipePointer)return;
    finishGallerySwipe(event.clientX-galleryTouchStartX,event.clientY-galleryTouchStartY);
    gallerySwipePointer=null;
  });
  galleryLightbox.addEventListener('pointercancel',()=>{
    galleryLightboxImage.style.transform='';
    gallerySwipePointer=null;
  });
}else{
  galleryLightbox.addEventListener('touchstart',event=>{
    galleryTouchStartX=event.changedTouches[0].clientX;
    galleryTouchStartY=event.changedTouches[0].clientY;
  },{passive:true});
  galleryLightbox.addEventListener('touchend',event=>{
    finishGallerySwipe(
      event.changedTouches[0].clientX-galleryTouchStartX,
      event.changedTouches[0].clientY-galleryTouchStartY
    );
  },{passive:true});
}
document.addEventListener('keydown',event=>{
  if(!galleryLightbox.classList.contains('is-open'))return;
  if(event.key==='Escape')closeGallery();
  if(event.key==='ArrowLeft')moveGallery(-1);
  if(event.key==='ArrowRight')moveGallery(1);
});

const fullscreenToggle=document.getElementById('fullscreenToggle');
const fullscreenIcon=fullscreenToggle.querySelector('i');
function currentFullscreenElement(){
  return document.fullscreenElement||document.webkitFullscreenElement||null;
}
function updateFullscreenButton(){
  const active=Boolean(currentFullscreenElement());
  fullscreenIcon.classList.toggle('fa-expand',!active);
  fullscreenIcon.classList.toggle('fa-compress',active);
  const label=active?'Exit fullscreen':'Enter fullscreen';
  fullscreenToggle.setAttribute('aria-label',label);
  fullscreenToggle.title=label;
  fullscreenToggle.setAttribute('aria-pressed',String(active));
}
async function toggleFullscreen(){
  try{
    if(currentFullscreenElement()){
      const exit=document.exitFullscreen||document.webkitExitFullscreen;
      if(exit)await exit.call(document);
    }else{
      const enter=document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen;
      if(enter)await enter.call(document.documentElement);
    }
  }catch(error){
    console.warn('Fullscreen mode is unavailable in this browser.',error);
  }
}
fullscreenToggle.addEventListener('click',toggleFullscreen);
document.addEventListener('fullscreenchange',updateFullscreenButton);
document.addEventListener('webkitfullscreenchange',updateFullscreenButton);
updateFullscreenButton();

const weatherElements={
  refresh:document.getElementById('weatherRefresh'),
  date:document.getElementById('weatherDate'),
  icon:document.getElementById('weatherIcon'),
  temperature:document.getElementById('weatherTemperature'),
  condition:document.getElementById('weatherCondition'),
  feels:document.getElementById('weatherFeels'),
  range:document.getElementById('weatherRange'),
  humidity:document.getElementById('weatherHumidity'),
  wind:document.getElementById('weatherWind')
};
const weatherCodes={
  0:['Clear sky','fa-sun'],1:['Mainly clear','fa-sun'],2:['Partly cloudy','fa-cloud-sun'],3:['Overcast','fa-cloud'],
  45:['Foggy','fa-smog'],48:['Rime fog','fa-smog'],51:['Light drizzle','fa-cloud-rain'],53:['Drizzle','fa-cloud-rain'],
  55:['Heavy drizzle','fa-cloud-showers-heavy'],56:['Freezing drizzle','fa-cloud-rain'],57:['Freezing drizzle','fa-cloud-showers-heavy'],
  61:['Light rain','fa-cloud-rain'],63:['Rain','fa-cloud-showers-heavy'],65:['Heavy rain','fa-cloud-showers-heavy'],
  66:['Freezing rain','fa-cloud-rain'],67:['Heavy freezing rain','fa-cloud-showers-heavy'],71:['Light snow','fa-snowflake'],
  73:['Snow','fa-snowflake'],75:['Heavy snow','fa-snowflake'],77:['Snow grains','fa-snowflake'],
  80:['Light showers','fa-cloud-sun-rain'],81:['Showers','fa-cloud-showers-heavy'],82:['Heavy showers','fa-cloud-showers-heavy'],
  85:['Snow showers','fa-snowflake'],86:['Heavy snow showers','fa-snowflake'],95:['Thunderstorm','fa-cloud-bolt'],
  96:['Thunderstorm with hail','fa-cloud-bolt'],99:['Severe thunderstorm','fa-cloud-bolt']
};
let weatherAbortController=null;
function rawaiDate(value=new Date()){
  const localeByLanguage={en:'en-GB',fr:'fr-FR',th:'th-TH',ru:'ru-RU',zh:'zh-CN'};
  const language=document.documentElement.lang||'en';
  weatherElements.date.textContent=new Intl.DateTimeFormat(localeByLanguage[language]||'en-GB',{
    weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Bangkok'
  }).format(value);
}
function setWeatherIcon(icon){
  weatherElements.icon.className=`fa-solid ${icon} weather-station__icon`;
}
async function loadRawaiWeather(){
  weatherAbortController?.abort();
  weatherAbortController=new AbortController();
  const timeout=window.setTimeout(()=>weatherAbortController.abort(),8000);
  weatherElements.refresh.classList.add('is-loading');
  weatherElements.condition.textContent='Updating weather…';
  try{
    const endpoint='https://api.open-meteo.com/v1/forecast?latitude=7.7797&longitude=98.3253&current=temperature_2m,apparent_temperature,is_day,weather_code,relative_humidity_2m,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min&timezone=Asia%2FBangkok&forecast_days=1';
    const response=await fetch(endpoint,{signal:weatherAbortController.signal});
    if(!response.ok)throw new Error(`Weather response ${response.status}`);
    const data=await response.json();
    const current=data.current;
    const [condition,dayIcon]=weatherCodes[current.weather_code]||['Current conditions','fa-cloud-sun'];
    const icon=current.is_day===0&&current.weather_code<=1?'fa-moon':dayIcon;
    setWeatherIcon(icon);
    weatherElements.temperature.textContent=`${Math.round(current.temperature_2m)}°`;
    weatherElements.condition.textContent=condition;
    weatherElements.feels.textContent=`${Math.round(current.apparent_temperature)}°`;
    weatherElements.range.textContent=`${Math.round(data.daily.temperature_2m_min[0])}° / ${Math.round(data.daily.temperature_2m_max[0])}°`;
    weatherElements.humidity.textContent=`${Math.round(current.relative_humidity_2m)}%`;
    weatherElements.wind.textContent=`${Math.round(current.wind_speed_10m)} km/h`;
    rawaiDate(new Date(current.time));
  }catch(error){
    if(error.name!=='AbortError')console.warn('Rawai weather is temporarily unavailable.',error);
    setWeatherIcon('fa-cloud');
    weatherElements.condition.textContent='Weather temporarily unavailable';
  }finally{
    window.clearTimeout(timeout);
    weatherElements.refresh.classList.remove('is-loading');
  }
}
weatherElements.refresh.addEventListener('click',loadRawaiWeather);
rawaiDate();
loadRawaiWeather();

const languageSelect=document.getElementById('languageSelect');
if(languageSelect){
  const languageSelector=languageSelect.closest('.language-selector');
  const languageToggle=document.getElementById('languageToggle');
  const languageMenu=document.getElementById('languageMenu');
  const languageCurrent=document.getElementById('languageCurrent');
  const languageButtons=[...languageMenu.querySelectorAll('[data-language]')];
  const supportedLanguages=['fr','en','th','ru','zh'];
  const languageNames={fr:'Français',en:'English',th:'ไทย',ru:'Русский',zh:'中文'};
  const separator='[[[DGSEP]]]';
  const originals=new WeakMap();
  let currentLanguage='en';
  let translationRun=0;
  let applyingTranslation=false;
  let observerTimer=0;
  const savedLanguage=localStorage.getItem('dreamGardenLanguage');
  const requestedLanguage=new URLSearchParams(location.search).get('lang');
  const initialLanguage=supportedLanguages.includes(requestedLanguage)?requestedLanguage:(supportedLanguages.includes(savedLanguage)?savedLanguage:'en');
  languageSelect.value=initialLanguage;

  function syncLanguageControl(language){
    const code=language.toUpperCase();
    languageCurrent.textContent=`${code} · ${languageNames[language]}`;
    languageCurrent.dataset.code=code;
    languageButtons.forEach(button=>{
      const active=button.dataset.language===language;
      button.classList.toggle('is-active',active);
      button.setAttribute('aria-selected',String(active));
    });
  }
  function closeLanguageMenu(){
    languageMenu.hidden=true;
    languageSelector.classList.remove('is-open');
    languageToggle.setAttribute('aria-expanded','false');
  }
  function openLanguageMenu(){
    languageMenu.hidden=false;
    languageSelector.classList.add('is-open');
    languageToggle.setAttribute('aria-expanded','true');
    languageButtons.find(button=>button.classList.contains('is-active'))?.focus();
  }
  syncLanguageControl(initialLanguage);
  languageToggle.addEventListener('click',()=>languageMenu.hidden?openLanguageMenu():closeLanguageMenu());
  languageButtons.forEach(button=>button.addEventListener('click',()=>{
    languageSelect.value=button.dataset.language;
    syncLanguageControl(languageSelect.value);
    closeLanguageMenu();
    languageSelect.dispatchEvent(new Event('change',{bubbles:true}));
    languageToggle.focus();
  }));
  document.addEventListener('click',event=>{if(!languageSelector.contains(event.target))closeLanguageMenu()});
  document.addEventListener('keydown',event=>{if(event.key==='Escape'&&!languageMenu.hidden){closeLanguageMenu();languageToggle.focus()}});

  function translationCache(language){
    return {...(window.DG_TRANSLATIONS?.[language]||{})};
  }
  function saveTranslationCache(){ }
  function canTranslate(value){
    return value&&/[A-Za-zÀ-ÿก-๙А-Яа-я]/.test(value)&&!/^https?:/i.test(value);
  }
  function excluded(element){
    return !element||element.closest('.notranslate,script,style,noscript,code,pre,select');
  }
  function collectTranslationEntries(root=document.body){
    const entries=[];
    const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode(node){
      const value=node.nodeValue.replace(/\s+/g,' ').trim();
      return !excluded(node.parentElement)&&canTranslate(value)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;
    }});
    let node;
    while((node=walker.nextNode())){
      const textNode=node;
      if(!originals.has(textNode))originals.set(textNode,textNode.nodeValue);
      const original=originals.get(textNode);
      const leading=original.match(/^\s*/)?.[0]||'';
      const trailing=original.match(/\s*$/)?.[0]||'';
      entries.push({source:original.trim(),set:value=>{textNode.nodeValue=leading+value+trailing}});
    }
    root.querySelectorAll?.('[alt],[title],[aria-label],[placeholder]').forEach(element=>{
      if(excluded(element))return;
      ['alt','title','aria-label','placeholder'].forEach(attribute=>{
        if(!element.hasAttribute(attribute))return;
        const key=`i18nOriginal${attribute.replace(/-([a-z])/g,(_m,c)=>c.toUpperCase()).replace(/^./,c=>c.toUpperCase())}`;
        const source=element.dataset[key]||element.getAttribute(attribute);
        if(!canTranslate(source))return;
        element.dataset[key]=source;
        entries.push({source,set:value=>element.setAttribute(attribute,value)});
      });
    });
    return entries;
  }
  async function requestTranslations(texts,language){
    const dictionary=window.DG_TRANSLATIONS?.[language]||{};
    return texts.map(source=>dictionary[source]||source);
  }
  async function applyLanguage(language){
    const run=++translationRun;
    currentLanguage=supportedLanguages.includes(language)?language:'en';
    document.documentElement.lang=currentLanguage;
    document.documentElement.dir='ltr';
    rawaiDate();
    document.body.setAttribute('aria-busy','true');
    languageSelect.disabled=true;
    languageToggle.disabled=true;
    const entries=collectTranslationEntries();
    const cache=translationCache(currentLanguage);
    const missing=[...new Set(entries.map(entry=>entry.source).filter(source=>!cache[source]))];
    try{
      for(let index=0;index<missing.length;index+=12){
        if(run!==translationRun)return;
        const group=missing.slice(index,index+12);
        const translated=await requestTranslations(group,currentLanguage);
        group.forEach((source,itemIndex)=>{cache[source]=translated[itemIndex]||source});
      }
      if(run!==translationRun)return;
      saveTranslationCache(currentLanguage,cache);
      applyingTranslation=true;
      translationObserver.disconnect();
      entries.forEach(entry=>entry.set(cache[entry.source]||entry.source));
      document.title=cache['Dream Garden Pool Villa — Guest Guide']||document.title;
      document.dispatchEvent(new CustomEvent('dreamgarden:languagechange',{detail:{language:currentLanguage,name:languageNames[currentLanguage]}}));
    }catch(error){
      console.warn('Translation is temporarily unavailable.',error);
    }finally{
      applyingTranslation=false;
      translationObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
      if(run===translationRun){document.body.removeAttribute('aria-busy');languageSelect.disabled=false;languageToggle.disabled=false}
    }
  }
  const translationObserver=new MutationObserver(records=>{
    if(applyingTranslation)return;
    records.forEach(record=>{
      if(record.type==='characterData')originals.set(record.target,record.target.nodeValue);
    });
    clearTimeout(observerTimer);
    observerTimer=window.setTimeout(()=>applyLanguage(currentLanguage),120);
  });
  translationObserver.observe(document.body,{subtree:true,childList:true,characterData:true});
  languageSelect.addEventListener('change',()=>{
    const language=supportedLanguages.includes(languageSelect.value)?languageSelect.value:'en';
    syncLanguageControl(language);
    localStorage.setItem('dreamGardenLanguage',language);
    applyLanguage(language);
  });
  applyLanguage(initialLanguage);
}
