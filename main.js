let user = JSON.parse(localStorage.getItem('olx_user')) || null;

let ads = JSON.parse(localStorage.getItem('olx_ads_v12')) || [
  {id:1, title:'Chevrolet Malibu 2 Turbo', category:'Transport', price:285000000, img:'https://di-uploads-pod31.dealerinspire.com/rountreemoorechevy/uploads/2024/09/2025-malibu.jpg', desc:'2022 yil, 45 000 km, to\'liq komplektatsiya.', owner:'system'},
  {id:2, title:'MacBook Pro M3 14"', category:'Elektronika', price:21000000, img:'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80', desc:'16GB RAM, 512GB SSD. Kafolat bor.', owner:'system'},
  {id:3, title:"Toshkent City 3 xonali kvartira", category:"Ko'chmas mulk", price:1450000000, img:'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=600&q=80', desc:'Yangi qurilish, 12-qavat, 98 m².', owner:'system'},
  {id:4, title:'iPhone 15 Pro Max 256GB', category:'Elektronika', price:14500000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTufAYJaGQxijX70T851xNOFfyuLG605QDbK7tiAeF2Fg&s=10', desc:'Natural Titanium. Quti va kafolat bilan.', owner:'system'},
  {id:5, title:'Toyota Camry 70', category:'Transport', price:320000000, img:'https://carvizor.ru/upload/resize_cache/iblock/996/822_9999999_1/image001.jpg', desc:'2021, hybrid, 38 000 km.', owner:'system'},
  {id:6, title:'Samsung Galaxy S24 Ultra', category:'Elektronika', price:12800000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQxGbCint0_v42pVWAPnuikKFB83-paKb6TL6qA-hPQg&s=10', desc:'512GB, titanium gray.', owner:'system'},
  {id:7, title:'Yangi mebel toplami', category:'Uy va mebel', price:18500000, img:'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80', desc:'Divan + 2 kreslo. Zamonaviy dizayn.', owner:'system'},
  {id:8, title:'Nike Air Force 1', category:'Kiyim-kechak', price:1450000, img:'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80', desc:'Original, 42 o\'lcham.', owner:'system'},
  {id:9, title:'Britaniya qisqa junli mushuk', category:'Hayvonot dunyosi', price:2500000, img:'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=600&q=80', desc:'3 oylik, emlangan, hujjatli.', owner:'system'},
  {id:10, title:'PlayStation 5 + 2 joystick', category:'Elektronika', price:7800000, img:'https://images.unsplash.com/photo-1606813907291-d86efa9b94db?auto=format&fit=crop&w=600&q=80', desc:'Diskli versiya, yangi.', owner:'system'},
  {id:11, title:'Kia Sportage 2023', category:'Transport', price:410000000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPsFp1SszUDrjLArHjVUK7Ar_K61WP6UuNnvL79e-IzQ&s=10', desc:'To\'liq optsiya, 12 000 km.', owner:'system'},
  {id:12, title:'Apple Watch Ultra 2', category:'Elektronika', price:9500000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_96LKtERLSbktpOHp2VvTXCJL-49QlwP3kQ6Ea_qO0A&s', desc:'Titanium, yangi.', owner:'system'},
  {id:13, title:'Hyundai Sonata 2022', category:'Transport', price:265000000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-wbka4nqu3JcGGt0gYmjb1PNZdIM7CF2dTewzMmYBCA&s=10', desc:'Hybrid, 29 000 km, toza.', owner:'system'},
  {id:14, title:'Sony WH-1000XM5', category:'Elektronika', price:4200000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEzck-uVd-6MCBn5rk0icliy4WoptbqSwNrEViJdCvIg&s=10', desc:'Noise cancelling, yangi.', owner:'system'},
  {id:15, title:'2 xonali kvartira Chilonzor', category:"Ko'chmas mulk", price:780000000, img:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=600&q=80', desc:'6-qavat, 68 m², ta\'mirlangan.', owner:'system'},
  {id:16, title:'Adidas Ultraboost 22', category:'Kiyim-kechak', price:1890000, img:'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?auto=format&fit=crop&w=600&q=80', desc:'Original, 43 o\'lcham.', owner:'system'},
  {id:17, title:'Ofis stoli + kreslo', category:'Uy va mebel', price:3200000, img:'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTMWWCbLlxBGgs-Bw349CDiMJeRO7VSfnUecapQJi3Q62-U7i9ZeX7i1mbMhCG5yGKXqEp43VtTR36171F5KQCVQD6IYH14m5c1_S9ym1L0miXZmMYzCWQB2w&usqp=CAc', desc:'Zamonaviy ofis mebeli. Stol + ergonomik kreslo.', owner:'system'},
  {id:18, title:'Golden Retriever kuchukcha', category:'Hayvonot dunyosi', price:4500000, img:'https://images.unsplash.com/photo-1558788353-f76d92427f16?auto=format&fit=crop&w=600&q=80', desc:'2 oylik, emlangan, hujjatli.', owner:'system'},
  {id:19, title:'Xiaomi 14 Ultra 512GB', category:'Elektronika', price:9800000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5oyD_D0iacHpL_yzbTRKT5_OM0yH-SU6c1eAyiTGgnA&s=10', desc:'Leica kamera, 512GB, yangi.', owner:'system'},
  {id:20, title:'Bycicle Trek Marlin 7', category:'Transport', price:8500000, img:'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTybDsiDk9WuPVhsboylts9dDf8zeXQL9tWdcUSLlS9hw&s=10', desc:'2023 model, 29", deyarli yangi.', owner:'system'}
];

let favs = [];
let cart = [];
function loadUserData(){
  if(!user){ favs = []; cart = []; return; }
  favs = JSON.parse(localStorage.getItem('olx_favs_' + user.email)) || [];
  cart = JSON.parse(localStorage.getItem('olx_cart_' + user.email)) || [];
}
loadUserData();
let notifications = JSON.parse(localStorage.getItem('olx_notifs')) || [];
let authMode = 'login';
let currentLang = localStorage.getItem('olx_lang') || 'uz';
let typedInstance = null;

const translations = {
  uz: {
    platform:"SAVDO PLATFORMASI", nav_ads:"E'lonlar", nav_create:"E'lon qo'shish", nav_myads:"Mening e'lonlarim",
    nav_favs:"Saqlanganlar", nav_cart:"Savatcha", settings:"Sozlamalar", language:"Til", theme:"Mavzu",
    theme_dark:"Tungi rejim", theme_light:"Kunduzgi rejim", login:"Kirish", register:"Ro'yxatdan o'tish", logout:"Chiqish",
    account:"Akkaunt", edit_profile:"Profilni tahrirlash", change_password:"Parolni o'zgartirish", btn_save:"Saqlash",
    hero_badge:"O'zbekistondagi ishonchli e'lonlar platformasi",
    hero_typed:["Soting va sotib oling — tez, oson va xavfsiz!","Eng yaxshi e'lonlar platformasi!","Tez, qulay va ishonchli savdo!"],
    hero_desc:"Avtomobillar, ko'chmas mulk, elektronika va kundalik buyumlar. Tez, xavfsiz va qulay savdo.",
    hero_register:"Bepul ro'yxatdan o'tish", hero_login:"Akkauntga kirish",
    feat1_title:"Tez qidiruv", feat1_desc:"Minglab e'lonlar orasida keraklisini bir zumda toping",
    feat2_title:"Qulay interfeys", feat2_desc:"Zamonaviy va tushunarli dizayn",
    feat3_title:"Ishonchli muhit", feat3_desc:"Xavfsiz savdo uchun yaratilgan platforma",
    feat4_title:"Tezkor savdo", feat4_desc:"Sotish va xarid qilish endi juda oson",
    search_placeholder:"Mahsulot nomini yozing...", cat_all:"Barcha kategoriyalar",
    cat_transport:"Transport", cat_electronics:"Elektronika", cat_realty:"Ko'chmas mulk",
    cat_clothes:"Kiyim-kechak", cat_home:"Uy va mebel", cat_animals:"Hayvonlar",
    sort_default:"Saralash", sort_low:"Narx: pastdan yuqoriga", sort_high:"Narx: yuqoridan pastga",
    create_title:"Yangi E'lon Joylash", label_title:"Sarlavha", label_category:"Kategoriya",
    label_price:"Narxi (UZS)", label_image:"Rasm URL", label_desc:"Tavsif", btn_publish:"E'lonni chop etish",
    myads_title:"Mening E'lonlarim", favs_title:"Saqlangan E'lonlar", cart_title:"Savatcha",
    cart_total:"Umumiy summa:", btn_checkout:"Buyurtma berish",
    modal_login:"Akkauntga kirish", modal_register:"Bepul ro'yxatdan o'tish",
    label_name:"Ismingiz", label_email:"Email", label_password:"Parol",
    btn_login:"Kirish", btn_register:"Ro'yxatdan o'tish",
    toast_welcome:"Xush kelibsiz", toast_logout:"Tizimdan chiqdingiz",
    toast_need_login:"Bo'limlarni ko'rish uchun avval tizimga kiring!",
    toast_ad_added:"E'lon muvaffaqiyatli qo'shildi!", toast_fav_add:"Saqlanganlarga qo'shildi!",
    toast_fav_remove:"Saqlanganlardan olib tashlandi", toast_cart_add:"Savatchaga qo'shildi!",
    toast_ad_deleted:"E'lon o'chirildi", toast_order:"Buyurtmangiz qabul qilindi!",
    toast_profile:"Profil yangilandi!", toast_pass_changed:"Parol muvaffaqiyatli o'zgartirildi!",
    toast_forgot:"Parolni tiklash havolasi yuborildi (demo)",
    empty_myads:"Sizda hali e'lonlar mavjud emas.", empty_favs:"Saqlangan e'lonlar bo'sh.", empty_cart:"Savatchangiz bo'sh.",
    btn_cart:"Savatga", btn_remove:"Olib tashlash", btn_delete:"O'chirish",
    popular_cats:"Ommabop kategoriyalar", popular_ads:"Mashhur e'lonlar", see_all:"Barcha e'lonlarni ko'rish",
    how_title:"Qanday ishlaydi?", how1_title:"Ro'yxatdan o'ting", how1_desc:"Bir daqiqada bepul akkaunt yarating",
    how2_title:"E'lon joylang yoki qidiring", how2_desc:"Minglab e'lonlar orasidan tanlang yoki o'zingiznikini qo'shing",
    how3_title:"Xavfsiz savdo qiling", how3_desc:"Sotib oling yoki soting — hammasi oddiy va xavfsiz",
    testimonials:"Foydalanuvchilar nima deydi?",
    stat_ads:"Faol e'lonlar", stat_users:"Foydalanuvchilar", stat_cities:"Shaharlar", stat_safe:"Xavfsiz savdo",
    notifications:"Bildirishnomalar", clear_all:"Tozalash",
    forgot_password:"Parolni unutdingizmi?", forgot_text:"Email manzilingizni kiriting, parolni tiklash havolasini yuboramiz.",
    send_link:"Havolani yuborish", back_login:"Orqaga",
    current_pass:"Joriy parol", new_pass:"Yangi parol", confirm_pass:"Yangi parolni tasdiqlang", btn_change:"O'zgartirish",
    detail_add_cart:"Savatchaga qo'shish", detail_fav:"Saqlash",
    footer_desc:"O'zbekistondagi eng yirik e'lonlar platformasi",
    footer_about:"Biz haqimizda", footer_safety:"Xavfsizlik", footer_help:"Yordam", footer_contact:"Aloqa"
  },
  en: {
    platform:"MARKETPLACE", nav_ads:"Listings", nav_create:"Post Ad", nav_myads:"My Ads",
    nav_favs:"Favorites", nav_cart:"Cart", settings:"Settings", language:"Language", theme:"Theme",
    theme_dark:"Dark mode", theme_light:"Light mode", login:"Login", register:"Sign up", logout:"Logout",
    account:"Account", edit_profile:"Edit profile", change_password:"Change password", btn_save:"Save",
    hero_badge:"Trusted marketplace of Uzbekistan",
    hero_typed:["Buy and sell — fast, easy and safe!","The best classifieds platform!","Quick, convenient and reliable trading!"],
    hero_desc:"Cars, real estate, electronics and everyday items. Fast, safe and convenient trading.",
    hero_register:"Sign up for free", hero_login:"Log in to account",
    feat1_title:"Fast search", feat1_desc:"Find what you need among thousands of ads instantly",
    feat2_title:"Convenient interface", feat2_desc:"Modern and intuitive design",
    feat3_title:"Trusted environment", feat3_desc:"Platform built for safe trading",
    feat4_title:"Quick deals", feat4_desc:"Selling and buying has never been easier",
    search_placeholder:"Search products...", cat_all:"All categories",
    cat_transport:"Transport", cat_electronics:"Electronics", cat_realty:"Real estate",
    cat_clothes:"Clothing", cat_home:"Home & furniture", cat_animals:"Animals",
    sort_default:"Sort by", sort_low:"Price: low to high", sort_high:"Price: high to low",
    create_title:"Post a New Ad", label_title:"Title", label_category:"Category",
    label_price:"Price (UZS)", label_image:"Image URL", label_desc:"Description", btn_publish:"Publish Ad",
    myads_title:"My Ads", favs_title:"Favorites", cart_title:"Cart",
    cart_total:"Total:", btn_checkout:"Checkout",
    modal_login:"Log in to account", modal_register:"Sign up for free",
    label_name:"Your name", label_email:"Email", label_password:"Password",
    btn_login:"Login", btn_register:"Sign up",
    toast_welcome:"Welcome", toast_logout:"You have logged out",
    toast_need_login:"Please log in to access this section!",
    toast_ad_added:"Ad successfully posted!", toast_fav_add:"Added to favorites!",
    toast_fav_remove:"Removed from favorites", toast_cart_add:"Added to cart!",
    toast_ad_deleted:"Ad deleted", toast_order:"Your order has been accepted!",
    toast_profile:"Profile updated!", toast_pass_changed:"Password successfully changed!",
    toast_forgot:"Password reset link sent (demo)",
    empty_myads:"You have no ads yet.", empty_favs:"Favorites are empty.", empty_cart:"Your cart is empty.",
    btn_cart:"Add to cart", btn_remove:"Remove", btn_delete:"Delete",
    popular_cats:"Popular categories", popular_ads:"Popular listings", see_all:"See all listings",
    how_title:"How it works?", how1_title:"Sign up", how1_desc:"Create a free account in one minute",
    how2_title:"Post or search", how2_desc:"Choose from thousands of ads or post your own",
    how3_title:"Trade safely", how3_desc:"Buy or sell — everything is simple and safe",
    testimonials:"What users say",
    stat_ads:"Active listings", stat_users:"Users", stat_cities:"Cities", stat_safe:"Safe deals",
    notifications:"Notifications", clear_all:"Clear all",
    forgot_password:"Forgot password?", forgot_text:"Enter your email and we will send a reset link.",
    send_link:"Send link", back_login:"Back",
    current_pass:"Current password", new_pass:"New password", confirm_pass:"Confirm new password", btn_change:"Change",
    detail_add_cart:"Add to cart", detail_fav:"Save",
    footer_desc:"The largest classifieds platform in Uzbekistan",
    footer_about:"About us", footer_safety:"Safety", footer_help:"Help", footer_contact:"Contact"
  },
  ru: {
    platform:"ТОРГОВАЯ ПЛАТФОРМА", nav_ads:"Объявления", nav_create:"Добавить", nav_myads:"Мои объявления",
    nav_favs:"Избранное", nav_cart:"Корзина", settings:"Настройки", language:"Язык", theme:"Тема",
    theme_dark:"Тёмный режим", theme_light:"Светлый режим", login:"Войти", register:"Регистрация", logout:"Выйти",
    account:"Аккаунт", edit_profile:"Редактировать профиль", change_password:"Сменить пароль", btn_save:"Сохранить",
    hero_badge:"Надёжная площадка объявлений Узбекистана",
    hero_typed:["Продавайте и покупайте — быстро, легко и безопасно!","Лучшая платформа объявлений!","Быстрая, удобная и надёжная торговля!"],
    hero_desc:"Автомобили, недвижимость, электроника и товары повседневного спроса. Быстро, безопасно и удобно.",
    hero_register:"Бесплатная регистрация", hero_login:"Войти в аккаунт",
    feat1_title:"Быстрый поиск", feat1_desc:"Найдите нужное среди тысяч объявлений за секунды",
    feat2_title:"Удобный интерфейс", feat2_desc:"Современный и понятный дизайн",
    feat3_title:"Надёжная среда", feat3_desc:"Платформа создана для безопасной торговли",
    feat4_title:"Быстрые сделки", feat4_desc:"Продавать и покупать стало ещё проще",
    search_placeholder:"Поиск товаров...", cat_all:"Все категории",
    cat_transport:"Транспорт", cat_electronics:"Электроника", cat_realty:"Недвижимость",
    cat_clothes:"Одежда", cat_home:"Дом и мебель", cat_animals:"Животные",
    sort_default:"Сортировка", sort_low:"Цена: по возрастанию", sort_high:"Цена: по убыванию",
    create_title:"Разместить объявление", label_title:"Заголовок", label_category:"Категория",
    label_price:"Цена (UZS)", label_image:"Ссылка на изображение", label_desc:"Описание", btn_publish:"Опубликовать",
    myads_title:"Мои объявления", favs_title:"Избранное", cart_title:"Корзина",
    cart_total:"Итого:", btn_checkout:"Оформить заказ",
    modal_login:"Вход в аккаунт", modal_register:"Бесплатная регистрация",
    label_name:"Ваше имя", label_email:"Email", label_password:"Пароль",
    btn_login:"Войти", btn_register:"Зарегистрироваться",
    toast_welcome:"Добро пожаловать", toast_logout:"Вы вышли из системы",
    toast_need_login:"Для доступа к разделу войдите в систему!",
    toast_ad_added:"Объявление успешно добавлено!", toast_fav_add:"Добавлено в избранное!",
    toast_fav_remove:"Удалено из избранного", toast_cart_add:"Добавлено в корзину!",
    toast_ad_deleted:"Объявление удалено", toast_order:"Ваш заказ принят!",
    toast_profile:"Профиль обновлён!", toast_pass_changed:"Пароль успешно изменён!",
    toast_forgot:"Ссылка для сброса пароля отправлена (демо)",
    empty_myads:"У вас пока нет объявлений.", empty_favs:"Избранное пусто.", empty_cart:"Корзина пуста.",
    btn_cart:"В корзину", btn_remove:"Убрать", btn_delete:"Удалить",
    popular_cats:"Популярные категории", popular_ads:"Популярные объявления", see_all:"Смотреть все объявления",
    how_title:"Как это работает?", how1_title:"Зарегистрируйтесь", how1_desc:"Создайте бесплатный аккаунт за минуту",
    how2_title:"Разместите или ищите", how2_desc:"Выберите из тысяч объявлений или добавьте своё",
    how3_title:"Торгуйте безопасно", how3_desc:"Покупайте или продавайте — всё просто и безопасно",
    testimonials:"Что говорят пользователи",
    stat_ads:"Активные объявления", stat_users:"Пользователи", stat_cities:"Города", stat_safe:"Безопасные сделки",
    notifications:"Уведомления", clear_all:"Очистить",
    forgot_password:"Забыли пароль?", forgot_text:"Введите email и мы отправим ссылку для сброса.",
    send_link:"Отправить ссылку", back_login:"Назад",
    current_pass:"Текущий пароль", new_pass:"Новый пароль", confirm_pass:"Подтвердите новый пароль", btn_change:"Изменить",
    detail_add_cart:"В корзину", detail_fav:"Сохранить",
    footer_desc:"Крупнейшая площадка объявлений Узбекистана",
    footer_about:"О нас", footer_safety:"Безопасность", footer_help:"Помощь", footer_contact:"Контакты"
  }
};

function t(key){ return (translations[currentLang] && translations[currentLang][key]) || key; }

function applyTranslations(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key = el.getAttribute('data-i18n');
    if(translations[currentLang][key]) el.textContent = translations[currentLang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
    const key = el.getAttribute('data-i18n-placeholder');
    if(translations[currentLang][key]) el.placeholder = translations[currentLang][key];
  });
  const theme = document.documentElement.getAttribute('data-theme');
  const themeLabel = document.getElementById('theme-label');
  if(themeLabel) themeLabel.textContent = theme === 'dark' ? t('theme_dark') : t('theme_light');
  if(authMode){
    const title = document.getElementById('modal-title');
    const btn = document.getElementById('modal-submit-btn');
    if(title) title.textContent = authMode === 'login' ? t('modal_login') : t('modal_register');
    if(btn) btn.innerHTML = `<span>${authMode === 'login' ? t('btn_login') : t('btn_register')}</span>`;
  }
  initTyped();
  renderLandingAds();
  if (typeof currentInfo !== 'undefined' && currentInfo && document.getElementById('info-modal').classList.contains('open')) openInfo(currentInfo);
}

function setLanguage(lang){
  currentLang = lang;
  localStorage.setItem('olx_lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.lang === lang));
  applyTranslations();
  showToast(lang === 'uz' ? "Til o'zgartirildi" : lang === 'en' ? "Language changed" : "Язык изменён");
}

function toggleTheme(){
  const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('olx_theme', next);
  applyThemeUI(next);
}
function applyThemeUI(theme){
  const icon = document.getElementById('theme-icon');
  const label = document.getElementById('theme-label');
  if(theme === 'dark'){
    if(icon) icon.className = 'fa-solid fa-moon icon-yellow';
    if(label) label.textContent = t('theme_dark');
  } else {
    if(icon) icon.className = 'fa-solid fa-sun icon-yellow';
    if(label) label.textContent = t('theme_light');
  }
}

function toggleSettings(){ document.getElementById('settings-menu').classList.toggle('open'); }
document.addEventListener('click', e => {
  const menu = document.getElementById('settings-menu');
  const btn = document.getElementById('settings-btn');
  if(menu && btn && !menu.contains(e.target) && !btn.contains(e.target)) menu.classList.remove('open');
  const nPanel = document.getElementById('notif-panel');
  const nBtn = document.querySelector('.notif-btn');
  if(nPanel && nBtn && !nPanel.contains(e.target) && !nBtn.contains(e.target)) nPanel.classList.remove('open');
});

function showToast(msg){
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 2800);
}

function fireConfetti(){
  const end = Date.now() + 3000;
  (function frame(){
    confetti({ particleCount: 3, angle: 60, spread: 55, origin: { x: 0 }, colors: ['#00e8f5','#facc15','#f43f5e'] });
    confetti({ particleCount: 3, angle: 120, spread: 55, origin: { x: 1 }, colors: ['#00e8f5','#facc15','#f43f5e'] });
    if(Date.now() < end) requestAnimationFrame(frame);
  })();
}

function addNotification(title, text, icon = 'fa-bell'){
  const n = { id: Date.now(), title, text, icon, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
  notifications.unshift(n);
  if(notifications.length > 20) notifications.pop();
  localStorage.setItem('olx_notifs', JSON.stringify(notifications));
  renderNotifications();
  const dot = document.getElementById('notif-dot');
  if(dot) dot.style.display = 'block';
}
function renderNotifications(){
  const list = document.getElementById('notif-list');
  if(!list) return;
  if(!notifications.length){
    list.innerHTML = `<div class="notif-empty">${t('notifications')} bo'sh</div>`;
    const dot = document.getElementById('notif-dot');
    if(dot) dot.style.display = 'none';
    return;
  }
  list.innerHTML = notifications.map(n => `
    <div class="notif-item">
      <div class="notif-icon"><i class="fa-solid ${n.icon}"></i></div>
      <div class="notif-body">
        <div class="notif-title">${n.title}</div>
        <div class="notif-text">${n.text}</div>
        <div class="notif-time">${n.time}</div>
      </div>
      <button class="notif-close" onclick="removeNotif(${n.id})"><i class="fa-solid fa-xmark"></i></button>
    </div>
  `).join('');
}
function removeNotif(id){
  notifications = notifications.filter(n => n.id !== id);
  localStorage.setItem('olx_notifs', JSON.stringify(notifications));
  renderNotifications();
}
function clearNotifications(){
  notifications = [];
  localStorage.setItem('olx_notifs', '[]');
  renderNotifications();
}
function toggleNotif(){
  document.getElementById('notif-panel').classList.toggle('open');
  const dot = document.getElementById('notif-dot');
  if(dot) dot.style.display = 'none';
}

function openModal(mode){
  authMode = mode;
  document.getElementById('auth-modal').classList.add('open');
  document.getElementById('auth-form').style.display = 'block';
  document.getElementById('forgot-form').style.display = 'none';
  document.getElementById('modal-title').textContent = mode === 'login' ? t('modal_login') : t('modal_register');
  document.getElementById('modal-submit-btn').innerHTML = `<span>${mode === 'login' ? t('btn_login') : t('btn_register')}</span>`;
  document.getElementById('name-field').style.display = mode === 'register' ? 'flex' : 'none';
  document.getElementById('forgot-link').style.display = mode === 'login' ? 'block' : 'none';
  document.getElementById('pass-field').style.display = 'block';
}
function closeModal(){ document.getElementById('auth-modal').classList.remove('open'); }
function showForgot(){
  document.getElementById('auth-form').style.display = 'none';
  document.getElementById('forgot-form').style.display = 'block';
  document.getElementById('modal-title').textContent = t('forgot_password');
}
function backToLogin(){
  document.getElementById('auth-form').style.display = 'block';
  document.getElementById('forgot-form').style.display = 'none';
  document.getElementById('modal-title').textContent = t('modal_login');
}
function sendForgot(){
  const email = document.getElementById('forgot-email').value.trim();
  if(!email) return;
  showToast(t('toast_forgot'));
  addNotification(t('forgot_password'), email + ' ga havola yuborildi (demo)', 'fa-envelope');
  backToLogin();
}
function submitAuth(e){
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const nameInput = document.getElementById('auth-name').value.trim();
  const isRegister = authMode === 'register';
  user = { name: isRegister && nameInput ? nameInput : email.split('@')[0], email };
  if(isRegister){
    favs = [];
    cart = [];
    ads = ads.filter(a => a.owner !== email);
  } else {
    loadUserData();
  }
  saveState();
  renderAuthHeader();
  closeModal();
  showToast(`${t('toast_welcome')}, ${user.name}!`);
  if(isRegister){
    fireConfetti();
    addNotification(t('toast_welcome'), `${user.name}, platformamizga xush kelibsiz!`, 'fa-user-check');
  }
  navigate('ads');
}
function logout(){
  user = null;
  loadUserData();
  saveState();
  renderAuthHeader();
  navigate('landing');
  showToast(t('toast_logout'));
}
function renderAuthHeader(){
  const container = document.getElementById('auth-buttons');
  const nav = document.getElementById('main-nav');
  const acc = document.getElementById('account-settings');
  const notifW = document.getElementById('notif-wrapper');

  if(user){
    if(nav) nav.style.display = 'flex';
    if(acc) acc.style.display = 'block';
    if(notifW) notifW.style.display = 'block';
    container.innerHTML = `
      <span class="user-badge-text"><i class="fa-solid fa-circle-user"></i> ${user.name}</span>
      <button class="btn btn-danger" onclick="logout()">
        <i class="fa-solid fa-right-from-bracket"></i> <span>${t('logout')}</span>
      </button>
    `;
  } else {
    if(nav) nav.style.display = 'none';
    if(acc) acc.style.display = 'none';
    if(notifW) notifW.style.display = 'none';
    container.innerHTML = `
      <button class="btn btn-login" onclick="openModal('login')">
        <i class="fa-solid fa-right-to-bracket"></i> <span>${t('login')}</span>
      </button>
      <button class="btn btn-register" onclick="openModal('register')">
        <i class="fa-solid fa-user-plus"></i> <span>${t('register')}</span>
      </button>
    `;
  }
  renderNotifications();
}

function openProfileModal(){
  if(!user) return;
  document.getElementById('profile-name').value = user.name;
  document.getElementById('profile-email').value = user.email;
  document.getElementById('profile-modal').classList.add('open');
  document.getElementById('settings-menu').classList.remove('open');
}
function closeProfileModal(){ document.getElementById('profile-modal').classList.remove('open'); }
function saveProfile(e){
  e.preventDefault();
  user.name = document.getElementById('profile-name').value.trim();
  saveState();
  renderAuthHeader();
  closeProfileModal();
  showToast(t('toast_profile'));
}
function openPasswordModal(){
  document.getElementById('password-modal').classList.add('open');
  document.getElementById('settings-menu').classList.remove('open');
}
function closePasswordModal(){ document.getElementById('password-modal').classList.remove('open'); }
function changePassword(e){
  e.preventDefault();
  const np = document.getElementById('new-pass').value;
  const cp = document.getElementById('confirm-pass').value;
  if(np !== cp){ showToast('Parollar mos kelmadi'); return; }
  showToast(t('toast_pass_changed'));
  addNotification(t('change_password'), t('toast_pass_changed'), 'fa-key');
  closePasswordModal();
  e.target.reset();
}

function navigate(viewId){
  if(!user && viewId !== 'landing'){
    showToast(t('toast_need_login'));
    openModal('login');
    return;
  }
  document.querySelectorAll('.section-view').forEach(el => el.classList.remove('active'));
  const target = document.getElementById(`view-${viewId}`);
  if(target) target.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
  const activeNav = document.getElementById(`nav-${viewId}`);
  if(activeNav) activeNav.classList.add('active');
  if(viewId === 'ads') renderAds();
  if(viewId === 'myads') renderMyAds();
  if(viewId === 'favs') renderFavs();
  if(viewId === 'cart') renderCart();
}
function quickFilter(cat){
  if(!user){ showToast(t('toast_need_login')); openModal('login'); return; }
  navigate('ads');
  setTimeout(() => { 
    document.getElementById('filter-cat').value = cat; 
    renderAds(); 
  }, 60);
}

function saveState(){
  localStorage.setItem('olx_user', JSON.stringify(user));
  localStorage.setItem('olx_ads_v12', JSON.stringify(ads));
  if(user){
    localStorage.setItem('olx_favs_' + user.email, JSON.stringify(favs));
    localStorage.setItem('olx_cart_' + user.email, JSON.stringify(cart));
  }
  updateBadges();
}
function updateBadges(){
  const myCount = user ? ads.filter(a => a.owner === user.email).length : 0;
  const favCount = user ? ads.filter(a => favs.includes(a.id)).length : 0;
  const cartCount = user ? cart.length : 0;
  const b1 = document.getElementById('badge-myads');
  const b2 = document.getElementById('badge-favs');
  const b3 = document.getElementById('badge-cart');
  if(b1) b1.textContent = myCount;
  if(b2) b2.textContent = favCount;
  if(b3) b3.textContent = cartCount;
}

function createAd(e){
  e.preventDefault();
  const newAd = {
    id: Date.now(),
    title: document.getElementById('new-title').value.trim(),
    category: document.getElementById('new-cat').value,
    price: Number(document.getElementById('new-price').value),
    img: document.getElementById('new-img').value.trim(),
    desc: document.getElementById('new-desc').value.trim() || 'Tavsif yo\'q',
    owner: user.email
  };
  ads.unshift(newAd);
  saveState();
  e.target.reset();
  showToast(t('toast_ad_added'));
  addNotification(t('toast_ad_added'), newAd.title, 'fa-plus-circle');
  navigate('ads');
}
function toggleFav(id){
  if(favs.includes(id)){
    favs = favs.filter(i => i !== id);
    showToast(t('toast_fav_remove'));
  } else {
    favs.push(id);
    showToast(t('toast_fav_add'));
    const ad = ads.find(a => a.id === id);
    if(ad) addNotification(t('toast_fav_add'), ad.title, 'fa-heart');
  }
  saveState();
  renderAds();
  if(document.getElementById('view-favs').classList.contains('active')) renderFavs();
  if(document.getElementById('detail-modal').classList.contains('open')) openDetail(id);
}
function addToCart(id){
  const item = ads.find(a => a.id === id);
  if(item){
    cart.push({ ...item });
    saveState();
    showToast(t('toast_cart_add'));
    addNotification(t('toast_cart_add'), item.title, 'fa-cart-plus');
  }
}
function openDetail(id){
  const ad = ads.find(a => a.id === id);
  if(!ad) return;
  const isFav = favs.includes(ad.id);
  document.getElementById('detail-content').innerHTML = `
    <img src="${ad.img}" class="detail-img" alt="${ad.title}" onerror="this.src='https://via.placeholder.com/600x400?text=Rasm+yoq'">
    <div class="detail-cat">${ad.category}</div>
    <div class="detail-title">${ad.title}</div>
    <div class="detail-price">${ad.price.toLocaleString()} UZS</div>
    <div class="detail-desc">${ad.desc || ''}</div>
    <div class="detail-actions">
      <button class="btn btn-register" onclick="addToCart(${ad.id}); closeDetail();">
        <i class="fa-solid fa-cart-plus"></i> ${t('detail_add_cart')}
      </button>
      <button class="btn btn-login" onclick="toggleFav(${ad.id})">
        <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart icon-pink"></i> ${t('detail_fav')}
      </button>
    </div>
  `;
  document.getElementById('detail-modal').classList.add('open');
}
function closeDetail(){ document.getElementById('detail-modal').classList.remove('open'); }

function renderAds(){
  const q = (document.getElementById('search-query')?.value || '').toLowerCase();
  const cat = document.getElementById('filter-cat')?.value || 'all';
  const sort = document.getElementById('sort-price')?.value || 'default';
  const list = document.getElementById('ads-list');
  if(!list) return;

  let filtered = ads.filter(a => {
    const matchQ = a.title.toLowerCase().includes(q);
    const matchCat = cat === 'all' || a.category === cat;
    return matchQ && matchCat;
  });

  if(sort === 'low') filtered.sort((a, b) => a.price - b.price);
  else if(sort === 'high') filtered.sort((a, b) => b.price - a.price);

  list.innerHTML = filtered.map(ad => {
    const isFav = favs.includes(ad.id);
    return `
      <div class="ad-card" onclick="openDetail(${ad.id})">
        <img src="${ad.img}" class="ad-img" alt="${ad.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x400?text=Rasm+yoq'">
        <div class="ad-content">
          <span class="ad-cat">${ad.category}</span>
          <div class="ad-title">${ad.title}</div>
          <div class="ad-price">${ad.price.toLocaleString()} UZS</div>
          <div class="ad-footer" onclick="event.stopPropagation()">
            <button class="btn btn-register card-action-btn" onclick="addToCart(${ad.id})">
              <i class="fa-solid fa-cart-plus"></i> ${t('btn_cart')}
            </button>
            <button class="btn btn-login" onclick="toggleFav(${ad.id})">
              <i class="fa-${isFav ? 'solid' : 'regular'} fa-heart icon-pink"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function renderLandingAds(){
  const list = document.getElementById('landing-ads');
  if(!list) return;
  list.innerHTML = ads.slice(0, 8).map(ad => `
    <div class="ad-card" onclick="if(!user){openModal('login')}else{openDetail(${ad.id})}">
      <img src="${ad.img}" class="ad-img" alt="${ad.title}" loading="lazy" onerror="this.src='https://via.placeholder.com/600x400?text=Rasm+yoq'">
      <div class="ad-content">
        <span class="ad-cat">${ad.category}</span>
        <div class="ad-title">${ad.title}</div>
        <div class="ad-price">${ad.price.toLocaleString()} UZS</div>
      </div>
    </div>
  `).join('');
}

function renderMyAds(){
  const list = document.getElementById('myads-list');
  const mine = ads.filter(a => a.owner === user.email);
  if(!mine.length){ list.innerHTML = `<p class="empty-msg">${t('empty_myads')}</p>`; return; }
  list.innerHTML = mine.map(ad => `
    <div class="ad-card" onclick="openDetail(${ad.id})">
      <img src="${ad.img}" class="ad-img" alt="${ad.title}" loading="lazy">
      <div class="ad-content">
        <span class="ad-cat">${ad.category}</span>
        <div class="ad-title">${ad.title}</div>
        <div class="ad-price">${ad.price.toLocaleString()} UZS</div>
        <button class="btn btn-danger card-delete-btn" onclick="event.stopPropagation(); deleteAd(${ad.id})">
          <i class="fa-solid fa-trash"></i> ${t('btn_delete')}
        </button>
      </div>
    </div>
  `).join('');
}
function deleteAd(id){
  ads = ads.filter(a => a.id !== id);
  favs = favs.filter(f => f !== id);
  cart = cart.filter(c => c.id !== id);
  saveState();
  renderMyAds();
  showToast(t('toast_ad_deleted'));
}

function renderFavs(){
  const list = document.getElementById('favs-list');
  const saved = ads.filter(a => favs.includes(a.id));
  if(!saved.length){ list.innerHTML = `<p class="empty-msg">${t('empty_favs')}</p>`; return; }
  list.innerHTML = saved.map(ad => `
    <div class="ad-card" onclick="openDetail(${ad.id})">
      <img src="${ad.img}" class="ad-img" alt="${ad.title}" loading="lazy">
      <div class="ad-content">
        <span class="ad-cat">${ad.category}</span>
        <div class="ad-title">${ad.title}</div>
        <div class="ad-price">${ad.price.toLocaleString()} UZS</div>
        <button class="btn btn-danger card-delete-btn" onclick="event.stopPropagation(); toggleFav(${ad.id})">${t('btn_remove')}</button>
      </div>
    </div>
  `).join('');
}

function renderCart(){
  const list = document.getElementById('cart-list');
  let sum = 0;
  if(!cart.length){
    list.innerHTML = `<p class="empty-msg">${t('empty_cart')}</p>`;
    document.getElementById('cart-total').textContent = '0 UZS';
    return;
  }
  list.innerHTML = cart.map((ad, idx) => {
    sum += ad.price;
    return `
      <div class="ad-card">
        <img src="${ad.img}" class="ad-img" alt="${ad.title}" loading="lazy">
        <div class="ad-content">
          <div class="ad-title">${ad.title}</div>
          <div class="ad-price">${ad.price.toLocaleString()} UZS</div>
          <button class="btn btn-danger card-delete-btn" onclick="removeCart(${idx})">${t('btn_delete')}</button>
        </div>
      </div>
    `;
  }).join('');
  document.getElementById('cart-total').textContent = `${sum.toLocaleString()} UZS`;
}
function removeCart(idx){ cart.splice(idx, 1); saveState(); renderCart(); }

function checkout(){
  if(!cart.length) return;
  const total = cart.reduce((s, i) => s + i.price, 0);
  cart = [];
  saveState();
  renderCart();
  showToast(t('toast_order'));
  fireConfetti();
  addNotification(t('toast_order'), `Umumiy summa: ${total.toLocaleString()} UZS`, 'fa-check-circle');
}

function initTyped(){
  if(typedInstance) typedInstance.destroy();
  const el = document.getElementById('typed-hero');
  if(!el) return;
  typedInstance = new Typed('#typed-hero', {
    strings: t('hero_typed'),
    typeSpeed: 40, backSpeed: 25, backDelay: 2200, startDelay: 300, loop: true, showCursor: true, cursorChar: '|'
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const savedTheme = localStorage.getItem('olx_theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  applyThemeUI(savedTheme);
  setLanguage(currentLang);
  renderAuthHeader();
  updateBadges();
  initTyped();
  renderLandingAds();
});

/* ============ FOOTER SAHIFALARI ============ */
let currentInfo = null;

const infoPages = {
  uz: {
    ui: { message:"Xabaringiz", send:"Yuborish", sent:"Xabaringiz yuborildi! Tez orada javob beramiz.", hours:"Ish vaqti", addr:"Manzil" },
    about: { icon:"fa-circle-info", title:"Biz haqimizda",
      intro:"OLX Uzbekistan — O'zbekistondagi qulay e'lonlar platformasi. Maqsadimiz sotuvchi va xaridorni tez, oson va xavfsiz bog'lash.",
      items:[
        ["fa-bullseye","Missiyamiz","Har bir inson uchun ishonchli va qulay savdo muhitini yaratish."],
        ["fa-bolt","Tezkorlik","E'lon joylash bir daqiqa, kerakli mahsulotni topish esa bir necha soniya vaqt oladi."],
        ["fa-shield-halved","Xavfsizlik","Foydalanuvchilar ma'lumotlari himoyalangan, shubhali e'lonlar nazorat qilinadi."],
        ["fa-users","Hamjamiyat","Toshkentdan Andijongacha minglab sotuvchi va xaridorlar bizga ishonadi."]
      ] },
    safety: { icon:"fa-shield-halved", title:"Xavfsizlik",
      intro:"Xavfsiz savdo qilish uchun quyidagi oddiy qoidalarga amal qiling:",
      items:[
        ["fa-ban","Oldindan to'lov qilmang","Mahsulotni ko'rmasdan pul o'tkazmang."],
        ["fa-location-dot","Uchrashuv joyi","Jamoat joylarida va kunduzi uchrashing."],
        ["fa-magnifying-glass","Mahsulotni tekshiring","Hujjatlar va holatini o'zingiz ko'rib tekshiring."],
        ["fa-lock","Maxfiy ma'lumot","Karta paroli, SMS kod va parolingizni hech kimga bermang."],
        ["fa-flag","Shubhali e'lon","Aldov belgilarini sezsangiz, biz bilan bog'laning."]
      ] },
    help: { icon:"fa-circle-question", title:"Yordam", intro:"Ko'p so'raladigan savollar:",
      faq:[
        ["E'lonni qanday joylayman?","Tizimga kiring, yuqoridagi \"E'lon qo'shish\" tugmasini bosing, ma'lumotlarni to'ldirib \"E'lonni chop etish\" ni bosing."],
        ["E'lonni saqlab qo'yish mumkinmi?","Ha. E'londagi yurak tugmasini bossangiz, u \"Saqlanganlar\" bo'limiga tushadi."],
        ["Parolni unutib qo'ysam-chi?","Kirish oynasida \"Parolni unutdingizmi?\" ni bosing va emailingizni kiriting."],
        ["Buyurtmani qanday beraman?","Kerakli e'lonlarni savatchaga qo'shing, so'ng \"Buyurtma berish\" ni bosing."],
        ["E'lonimni qanday o'chiraman?","\"Mening e'lonlarim\" bo'limiga kirib, e'lon ostidagi \"O'chirish\" tugmasini bosing."]
      ] },
    contact: { icon:"fa-headset", title:"Aloqa", intro:"Savolingiz bormi? Bizga yozing yoki qo'ng'iroq qiling.",
      rows:[["fa-envelope","support@olx-uz.demo"],["fa-phone","+998 71 000 00 00"],["fa-location-dot","Toshkent, O'zbekiston"],["fa-clock","09:00 – 18:00 (Du–Ju)"]] }
  },
  en: {
    ui: { message:"Your message", send:"Send", sent:"Message sent! We will reply soon.", hours:"Working hours", addr:"Address" },
    about: { icon:"fa-circle-info", title:"About us",
      intro:"OLX Uzbekistan is a convenient classifieds platform in Uzbekistan. Our goal is to connect sellers and buyers quickly, easily and safely.",
      items:[
        ["fa-bullseye","Our mission","To build a trusted and convenient trading environment for everyone."],
        ["fa-bolt","Speed","Posting an ad takes a minute and finding a product takes seconds."],
        ["fa-shield-halved","Safety","User data is protected and suspicious ads are monitored."],
        ["fa-users","Community","Thousands of sellers and buyers across the country trust us."]
      ] },
    safety: { icon:"fa-shield-halved", title:"Safety",
      intro:"Follow these simple rules to trade safely:",
      items:[
        ["fa-ban","No prepayment","Never transfer money before seeing the item."],
        ["fa-location-dot","Meeting place","Meet in public places during the day."],
        ["fa-magnifying-glass","Check the item","Inspect the condition and documents yourself."],
        ["fa-lock","Private data","Never share card PIN, SMS codes or passwords."],
        ["fa-flag","Suspicious ads","If you notice signs of fraud, contact us."]
      ] },
    help: { icon:"fa-circle-question", title:"Help", intro:"Frequently asked questions:",
      faq:[
        ["How do I post an ad?","Log in, click \"Post Ad\" at the top, fill in the details and press \"Publish Ad\"."],
        ["Can I save an ad?","Yes. Press the heart button on an ad and it will appear in \"Favorites\"."],
        ["I forgot my password","In the login window press \"Forgot password?\" and enter your email."],
        ["How do I place an order?","Add items to the cart, then press \"Checkout\"."],
        ["How do I delete my ad?","Open \"My Ads\" and press \"Delete\" under the ad."]
      ] },
    contact: { icon:"fa-headset", title:"Contact", intro:"Have a question? Write or call us.",
      rows:[["fa-envelope","support@olx-uz.demo"],["fa-phone","+998 71 000 00 00"],["fa-location-dot","Tashkent, Uzbekistan"],["fa-clock","09:00 – 18:00 (Mon–Fri)"]] }
  },
  ru: {
    ui: { message:"Ваше сообщение", send:"Отправить", sent:"Сообщение отправлено! Скоро ответим.", hours:"Время работы", addr:"Адрес" },
    about: { icon:"fa-circle-info", title:"О нас",
      intro:"OLX Uzbekistan — удобная платформа объявлений в Узбекистане. Наша цель — быстро, легко и безопасно связывать продавцов и покупателей.",
      items:[
        ["fa-bullseye","Наша миссия","Создать надёжную и удобную среду для торговли для каждого."],
        ["fa-bolt","Скорость","Разместить объявление — минута, найти товар — секунды."],
        ["fa-shield-halved","Безопасность","Данные пользователей защищены, подозрительные объявления проверяются."],
        ["fa-users","Сообщество","Тысячи продавцов и покупателей по всей стране доверяют нам."]
      ] },
    safety: { icon:"fa-shield-halved", title:"Безопасность",
      intro:"Соблюдайте простые правила для безопасной торговли:",
      items:[
        ["fa-ban","Без предоплаты","Не переводите деньги, не увидев товар."],
        ["fa-location-dot","Место встречи","Встречайтесь в людных местах днём."],
        ["fa-magnifying-glass","Проверяйте товар","Сами проверьте состояние и документы."],
        ["fa-lock","Личные данные","Никому не сообщайте PIN карты, SMS-коды и пароли."],
        ["fa-flag","Подозрительные объявления","Заметили признаки обмана — свяжитесь с нами."]
      ] },
    help: { icon:"fa-circle-question", title:"Помощь", intro:"Часто задаваемые вопросы:",
      faq:[
        ["Как разместить объявление?","Войдите, нажмите «Добавить», заполните данные и нажмите «Опубликовать»."],
        ["Можно ли сохранить объявление?","Да. Нажмите на сердечко — объявление появится в «Избранном»."],
        ["Забыл пароль","В окне входа нажмите «Забыли пароль?» и введите email."],
        ["Как оформить заказ?","Добавьте товары в корзину и нажмите «Оформить заказ»."],
        ["Как удалить объявление?","Откройте «Мои объявления» и нажмите «Удалить» под объявлением."]
      ] },
    contact: { icon:"fa-headset", title:"Контакты", intro:"Есть вопрос? Напишите или позвоните нам.",
      rows:[["fa-envelope","support@olx-uz.demo"],["fa-phone","+998 71 000 00 00"],["fa-location-dot","Ташкент, Узбекистан"],["fa-clock","09:00 – 18:00 (Пн–Пт)"]] }
  }
};

function openInfo(type){
  currentInfo = type;
  const L = infoPages[currentLang] || infoPages.uz;
  const p = L[type];
  if(!p) return;
  let body = `<p class="info-intro">${p.intro}</p>`;

  if(p.items){
    body += `<div class="info-list">` + p.items.map(i => `
      <div class="info-item">
        <div class="info-ico"><i class="fa-solid ${i[0]}"></i></div>
        <div><h4>${i[1]}</h4><p>${i[2]}</p></div>
      </div>`).join('') + `</div>`;
  }
  if(p.faq){
    body += `<div class="faq-list">` + p.faq.map(f => `
      <div class="faq-item">
        <button type="button" class="faq-q" onclick="this.parentElement.classList.toggle('open')">
          <span>${f[0]}</span><i class="fa-solid fa-chevron-down"></i>
        </button>
        <div class="faq-a">${f[1]}</div>
      </div>`).join('') + `</div>`;
  }
  if(p.rows){
    body += `<div class="info-list">` + p.rows.map(r => `
      <div class="info-item"><div class="info-ico"><i class="fa-solid ${r[0]}"></i></div><div class="info-row-text">${r[1]}</div></div>`).join('') + `</div>
      <form class="contact-form" onsubmit="sendContact(event)">
        <div class="form-group"><label>${t('label_name')}</label><input type="text" id="contact-name" class="form-input" required value="${user ? user.name : ''}"></div>
        <div class="form-group"><label>${t('label_email')}</label><input type="email" id="contact-email" class="form-input" required value="${user ? user.email : ''}"></div>
        <div class="form-group"><label>${L.ui.message}</label><textarea id="contact-msg" class="form-input" rows="3" required></textarea></div>
        <button type="submit" class="btn btn-register full-btn"><i class="fa-solid fa-paper-plane"></i> ${L.ui.send}</button>
      </form>`;
  }

  document.getElementById('info-content').innerHTML =
    `<h2><i class="fa-solid ${p.icon} icon-cyan"></i> ${p.title}</h2>` + body;
  document.getElementById('info-modal').classList.add('open');
}

function closeInfo(){
  document.getElementById('info-modal').classList.remove('open');
  currentInfo = null;
}

function sendContact(e){
  e.preventDefault();
  const L = infoPages[currentLang] || infoPages.uz;
  showToast(L.ui.sent);
  addNotification(L.contact.title, L.ui.sent, 'fa-envelope');
  closeInfo();
}

document.addEventListener('keydown', e => { if(e.key === 'Escape') closeInfo(); });