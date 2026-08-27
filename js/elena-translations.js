(function(){
  const maps=window.DG_TRANSLATIONS;
  if(!maps)return;
  const rows=[
    ['WELCOME TO RAWAI —','BIENVENUE À RAWAI —','ยินดีต้อนรับสู่ราไวย์ —','ДОБРО ПОЖАЛОВАТЬ В РАВАИ —','欢迎来到拉威 —'],
    ['DREAM GARDEN','DREAM GARDEN','ดรีมการ์เดน','DREAM GARDEN','梦幻花园'],
    ['YOUR PRIVATE','VOTRE REFUGE','พื้นที่ส่วนตัว','ВАШ ЛИЧНЫЙ','您的私人'],
    ['ESCAPE','D’ÉVASION','สถานที่พักผ่อน','УГОЛОК ОТДЫХА','度假天地'],
    ['Modern comfort, tropical calm and total privacy','Confort moderne, calme tropical et intimité absolue','ความสะดวกสบายทันสมัย ความสงบแบบทรอปิคอล และความเป็นส่วนตัวอย่างเต็มที่','Современный комфорт, тропическое спокойствие и полная приватность','现代舒适、热带宁静与完全私密'],
    ['Welcome to your private saltwater pool villa in Rawai — designed for effortless days, relaxed evenings and unforgettable stays.','Bienvenue dans votre villa privée avec piscine au sel à Rawai, pensée pour des journées sans contraintes, des soirées paisibles et des séjours inoubliables.','ยินดีต้อนรับสู่วิลล่าส่วนตัวพร้อมสระน้ำเกลือในราไวย์ ออกแบบมาเพื่อวันพักผ่อนสบาย ๆ ค่ำคืนอันผ่อนคลาย และการเข้าพักที่น่าจดจำ','Добро пожаловать на частную виллу с солёным бассейном в Раваи — для беззаботных дней, спокойных вечеров и незабываемого отдыха.','欢迎来到拉威的私人盐水泳池别墅，轻松度日、静享夜晚，留下难忘回忆。'],
    ['DISCOVER THE VILLA','DÉCOUVRIR LA VILLA','ค้นพบวิลล่า','ПОСМОТРЕТЬ ВИЛЛУ','探索别墅'],
    ['GUESTS','PERSONNES','ผู้เข้าพัก','ГОСТЕЙ','位客人'],['OF LUXURY','DE LUXE','แห่งความหรูหรา','РОСКОШИ','奢华空间'],
    ['BEDROOMS','CHAMBRES','ห้องนอน','СПАЛЬНИ','卧室'],['BATHROOMS','SALLES DE BAINS','ห้องน้ำ','ВАННЫЕ КОМНАТЫ','浴室'],
    ['KITCHENS','CUISINES','ห้องครัว','КУХНИ','厨房'],['private saltwater pool','PISCINE PRIVÉE','สระว่ายน้ำส่วนตัว','ЧАСТНЫЙ БАССЕЙН','私人泳池'],
    ['SERVICE PREMIUM','SERVICE PREMIUM','บริการระดับพรีเมียม','ПРЕМИУМ-СЕРВИС','尊享服务'],
    ['YOUR STAY','VOTRE SÉJOUR','การเข้าพักของคุณ','ВАШ ОТДЫХ','您的住宿'],
    ['Everything Ready,','Tout est prêt,','ทุกอย่างพร้อมแล้ว','ВСЁ ГОТОВО,','一切准备就绪，'],['Just Enjoy.','Profitez simplement.','เพียงแค่เพลิดเพลิน','ПРОСТО НАСЛАЖДАЙТЕСЬ.','尽情享受。'],
    ['Your private villa, fully equipped and ready for your stay. Everything you need for a comfortable and effortless holiday, all in one place.','Votre villa privée, entièrement équipée et prête pour votre séjour. Tout ce dont vous avez besoin pour des vacances confortables et sans effort, réuni en un seul lieu.','วิลล่าส่วนตัวพร้อมอุปกรณ์ครบครัน ทุกสิ่งที่คุณต้องการสำหรับวันหยุดที่สะดวกสบายอยู่ในที่เดียว','Ваша полностью оборудованная частная вилла готова к отдыху. Всё необходимое для комфортного отпуска — в одном месте.','设施齐全的私人别墅已为您准备妥当。舒适无忧假期所需的一切，尽在一处。'],
    ['1 LARGE TV','1 GRAND TÉLÉVISEUR','ทีวีจอใหญ่ 1 เครื่อง','1 БОЛЬШОЙ ТЕЛЕВИЗОР','1 台大屏电视'],['NETFLIX INCLUDED','NETFLIX INCLUS','รวม NETFLIX','NETFLIX ВКЛЮЧЁН','包含 NETFLIX'],
    ['FULLY EQUIPPED KITCHEN','CUISINE ENTIÈREMENT ÉQUIPÉE','ครัวพร้อมอุปกรณ์ครบครัน','ПОЛНОСТЬЮ ОБОРУДОВАННАЯ КУХНЯ','设施齐全的厨房'],
    ['EVERYTHING YOU NEED','TOUT CE DONT VOUS AVEZ BESOIN','ทุกสิ่งที่คุณต้องการ','ВСЁ НЕОБХОДИМОЕ','一应俱全'],
    ['BBQ & OUTDOOR DINING','BARBECUE ET REPAS EN EXTÉRIEUR','บาร์บีคิวและรับประทานอาหารกลางแจ้ง','БАРБЕКЮ И УЖИНЫ НА ОТКРЫТОМ ВОЗДУХЕ','烧烤与户外用餐'],
    ['SPACIOUS LIVING & DINING','SALON ET SALLE À MANGER SPACIEUX','ห้องนั่งเล่นและพื้นที่รับประทานอาหารกว้างขวาง','ПРОСТОРНАЯ ГОСТИНАЯ И СТОЛОВАЯ','宽敞的客厅与餐厅'],
    ['BEAUTIFUL TROPICAL GARDEN','MAGNIFIQUE JARDIN TROPICAL','สวนเขตร้อนอันสวยงาม','КРАСИВЫЙ ТРОПИЧЕСКИЙ САД','美丽的热带花园'],
    ['ENTIRE VILLA','VILLA ENTIÈRE','วิลล่าทั้งหลัง','ВСЯ ВИЛЛА','整栋别墅'],['100% PRIVATE','100 % PRIVÉE','เป็นส่วนตัว 100%','100% ПРИВАТНО','100% 私密'],
    ['YOUR PRIVATE VILLA —','VOTRE VILLA PRIVÉE —','วิลล่าส่วนตัวของคุณ —','ВАША ЧАСТНАЯ ВИЛЛА —','您的私人别墅 —'],
    ['Space, luxury','Espace, luxe','พื้นที่และความหรูหรา','ПРОСТОР, РОСКОШЬ','空间、奢华'],['and serenity','et sérénité','และความสงบ','И СПОКОЙСТВИЕ','与宁静'],
    ['VIEW THE GALLERY','VOIR LA GALERIE','ดูแกลเลอรี','СМОТРЕТЬ ГАЛЕРЕЮ','查看图库'],
    ['LAND AREA','ESPACE EXTÉRIEUR','พื้นที่กลางแจ้ง','ТЕРРИТОРИЯ','户外区域'],['POOL','PISCINE','สระว่ายน้ำ','БАССЕЙН','泳池'],
    ['COVERED PARKING','PARKING COUVERT','ที่จอดรถในร่ม','КРЫТАЯ ПАРКОВКА','有盖停车位'],['CAR + MOTORBIKE','VOITURE + MOTO','รถยนต์ + มอเตอร์ไซค์','АВТО + МОТОБАЙК','汽车 + 摩托车'],
    ['Amenities','Équipements','สิ่งอำนวยความสะดวก','УДОБСТВА','设施'],['In an emergency','En cas d’urgence','กรณีฉุกเฉิน','В ЭКСТРЕННОЙ СИТУАЦИИ','紧急情况'],
    ['The villa in pictures','La villa en images','ภาพวิลล่า','ВИЛЛА В ФОТОГРАФИЯХ','别墅图片'],['View more','Voir plus','ดูเพิ่มเติม','ПОКАЗАТЬ БОЛЬШЕ','查看更多'],
    ['DISCOVER','DÉCOUVRIR','ค้นพบ','ОТКРОЙТЕ','探索'],
    ['An authentic village with crystal-clear sea, local restaurants, markets and a variety of activities.','Un village authentique avec une mer cristalline, des restaurants locaux, des marchés et de nombreuses activités.','หมู่บ้านแท้ ๆ พร้อมทะเลใส ร้านอาหารท้องถิ่น ตลาด และกิจกรรมหลากหลาย','Аутентичная деревня с прозрачным морем, местными ресторанами, рынками и разнообразными развлечениями.','一个拥有清澈海水、当地餐厅、市场和丰富活动的原生态村庄。'],
    ['SELECTED SERVICES','SERVICES SÉLECTIONNÉS','บริการที่คัดสรร','ИЗБРАННЫЕ УСЛУГИ','精选服务'],['Our partners & services','Nos partenaires et services','พันธมิตรและบริการของเรา','НАШИ ПАРТНЁРЫ И УСЛУГИ','合作伙伴与服务'],
    ['SPA & MASSAGES','SPA ET MASSAGES','สปาและนวด','СПА И МАССАЖ','水疗与按摩'],['BARS','BARS','บาร์','БАРЫ','酒吧'],['MOTORBIKES','MOTOS','มอเตอร์ไซค์','МОТОБАЙКИ','摩托车'],
    ['Supermarkets','Supermarchés','ซูเปอร์มาร์เก็ต','СУПЕРМАРКЕТЫ','超市'],['Useful apps','Applications utiles','แอปที่มีประโยชน์','ПОЛЕЗНЫЕ ПРИЛОЖЕНИЯ','实用应用'],
    ['Share your experience','Partagez votre expérience','แบ่งปันประสบการณ์ของคุณ','ПОДЕЛИТЕСЬ ВПЕЧАТЛЕНИЯМИ','分享您的体验'],['Your review matters to us.','Votre avis compte pour nous.','ความคิดเห็นของคุณสำคัญสำหรับเรา','ВАШ ОТЗЫВ ВАЖЕН ДЛЯ НАС.','您的评价对我们很重要。'],
    ['Leave a review →','Laisser un avis →','เขียนรีวิว →','ОСТАВИТЬ ОТЗЫВ →','留下评价 →'],['Legal Information','Mentions légales','ข้อมูลทางกฎหมาย','ПРАВОВАЯ ИНФОРМАЦИЯ','法律信息']
  ];
  rows.forEach(([en,fr,th,ru,zh])=>{maps.en[en]=en;maps.fr[en]=fr;maps.th[en]=th;maps.ru[en]=ru;maps.zh[en]=zh});
})();
