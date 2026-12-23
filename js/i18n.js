// 3 tilli interfeys (uz / ru / en). Manba til — o'zbekcha: sahifadagi matn lug'atdan topilsa tarjima qilinadi.
(function(){
window.TK=window.TK||{};
const LANGS=['uz','ru','en'];
let lang=TK.store?TK.store.get('lang','uz'):'uz';if(LANGS.indexOf(lang)<0)lang='uz';TK.lang=lang;
// Format: o'zbekcha|русский|english. ":" bilan tugaydigan kalitlar — old qo'shimcha (prefiks).
const RAW=`
Bosh sahifa|Главная|Home
Shablonlar|Шаблоны|Templates
Qanday ishlaydi?|Как это работает?|How it works
Savollar|Вопросы|FAQ
Kabinet|Кабинет|Dashboard
Chiqish|Выйти|Log out
Kirish|Войти|Log in
Taklifnoma yaratish|Создать приглашение|Create invitation
Til|Язык|Language
Mavzu|Тема|Theme
Menyu|Меню|Menu
© 2026 TAKLIFNOMA UZ. Barcha huquqlar himoyalangan.|© 2026 TAKLIFNOMA UZ. Все права защищены.|© 2026 TAKLIFNOMA UZ. All rights reserved.
Eng go'zal lahzalaringiz uchun unutilmas taklifnomalar.|Незабываемые приглашения для ваших самых прекрасных моментов.|Unforgettable invitations for your most beautiful moments.
To'y, tug'ilgan kun va boshqa maxsus kunlaringiz uchun bir necha daqiqada ajoyib elektron taklifnomalar yarating.|Создайте великолепные электронные приглашения на свадьбу, день рождения и другие особые события за несколько минут.|Create beautiful online invitations for weddings, birthdays and other special days in minutes.
Shablonlarni ko'rish|Смотреть шаблоны|Browse templates
15 avgust 2027, 18:00|15 августа 2027, 18:00|August 15, 2027, 6:00 PM
"Samarqand" to'yxonasi|Банкетный зал «Самарканд»|"Samarkand" banquet hall
Yaratilgan taklifnomalar|Созданные приглашения|Invitations created
Tadbir turlari|Типы событий|Event types
Mashhur shablonlar|Популярные шаблоны|Popular templates
Barcha shablonlar|Все шаблоны|All templates
1. Shablon tanlang|1. Выберите шаблон|1. Pick a template
12 ta tayyor dizayndan o'zingizga yoqqanini tanlang.|Выберите понравившийся из 12 готовых дизайнов.|Choose your favourite from 12 ready-made designs.
2. Ma'lumot kiriting|2. Введите данные|2. Enter details
Ism, sana, manzil va ranglarni kiriting — natija darhol ko'rinadi.|Укажите имена, дату, адрес и цвета — результат виден сразу.|Add names, date, address and colours — you see the result instantly.
3. Ulashing|3. Поделитесь|3. Share it
Havola, Telegram, WhatsApp, PNG yoki PDF orqali yuboring.|Отправьте ссылкой, через Telegram, WhatsApp, PNG или PDF.|Send it as a link, via Telegram, WhatsApp, PNG or PDF.
Ko'p so'raladigan savollar|Частые вопросы|Frequently asked questions
Taklifnoma qanday ulashiladi?|Как поделиться приглашением?|How do I share an invitation?
Yaratgandan so'ng havola olasiz. Uni Telegram, WhatsApp orqali yuborishingiz mumkin.|После создания вы получите ссылку. Её можно отправить через Telegram или WhatsApp.|After creating it you get a link. You can send it via Telegram or WhatsApp.
PDF va PNG yuklab olsa bo'ladimi?|Можно ли скачать PDF и PNG?|Can I download PDF and PNG?
Ha, taklifnoma sahifasida "PNG" va "PDF" tugmalari bor.|Да, на странице приглашения есть кнопки «PNG» и «PDF».|Yes, the invitation page has "PNG" and "PDF" buttons.
Ma'lumotlarim qayerda saqlanadi?|Где хранятся мои данные?|Where is my data stored?
Hozircha faqat shu brauzerda (LocalStorage). Bulutli saqlash uchun Firebase ulash kerak (README ga qarang).|Пока только в этом браузере (LocalStorage). Для облачного хранения нужно подключить Firebase (см. README).|For now only in this browser (LocalStorage). Cloud storage needs Firebase (see README).
Qidirish...|Поиск...|Search...
Qidirish|Поиск|Search
Barcha kategoriyalar|Все категории|All categories
Narx: barchasi|Цена: все|Price: all
Bepul|Бесплатно|Free
Premium|Премиум|Premium
Saralash|Сортировка|Sort
Nomi bo'yicha|По названию|By name
Arzonroq|Дешевле|Cheapest first
Qimmatroq|Дороже|Most expensive first
To'y|Свадьба|Wedding
Nikoh|Никох|Nikah
Tug'ilgan kun|День рождения|Birthday
Sunnat to'yi|Сунат-той|Sunnat celebration
Unashtiruv|Помолвка|Engagement
Yubiley|Юбилей|Anniversary
Beshik to'yi|Бешик-той|Cradle celebration
Bitiruv kechasi|Выпускной вечер|Graduation party
Korporativ tadbir|Корпоратив|Corporate event
Boshqa|Другое|Other
Ko'rish|Смотреть|View
Tanlash|Выбрать|Select
Sevimli|В избранное|Favorite
Hech narsa topilmadi. Filtrlarni o'zgartirib ko'ring.|Ничего не найдено. Попробуйте изменить фильтры.|Nothing found. Try changing the filters.
Sevimlilarga qo'shildi|Добавлено в избранное|Added to favorites
Sevimlilardan olindi|Удалено из избранного|Removed from favorites
Tahrirlash|Редактировать|Edit
Tadbir ma'lumotlari|Данные события|Event details
Sana va vaqt|Дата и время|Date and time
Manzil|Адрес|Location
Dizayn|Дизайн|Design
Rasm|Изображение|Image
Qo'shimcha|Дополнительно|Extras
Shablon|Шаблон|Template
Tadbir turi|Тип события|Event type
Tadbir nomi|Название события|Event name
Kuyov ismi|Имя жениха|Groom's name
Kelin ismi|Имя невесты|Bride's name
Tug'ilgan kun egasi|Именинник|Birthday person
Ota-onalar|Родители|Parents
Taklif matni|Текст приглашения|Invitation text
Sana|Дата|Date
Boshlanish|Начало|Start
Tugash|Окончание|End
Restoran nomi|Название ресторана|Venue name
Shahar|Город|City
Google Maps havolasi|Ссылка Google Maps|Google Maps link
Fon rangi|Цвет фона|Background colour
Matn rangi|Цвет текста|Text colour
Sarlavha rangi|Цвет заголовка|Title colour
Shrift|Шрифт|Font
Shrift o'lchami|Размер шрифта|Font size
Burchak yumaloqligi|Скругление углов|Corner radius
Rasmni o'chirish|Удалить изображение|Remove image
Countdown|Обратный отсчёт|Countdown
RSVP formasi|Форма RSVP|RSVP form
Taklifnomani yaratish|Создать приглашение|Create invitation
Tadbir nomi yoki ism kiriting|Укажите название события или имя|Enter an event name or a name
Sanani tanlang|Выберите дату|Pick a date
To'g'ri havola kiriting (https://...)|Введите корректную ссылку (https://...)|Enter a valid link (https://...)
Faqat PNG, JPG yoki WEBP|Только PNG, JPG или WEBP|PNG, JPG or WEBP only
Rasm 400 KB dan kichik bo'lsin|Изображение должно быть меньше 400 КБ|Image must be under 400 KB
Xatolarni tuzating|Исправьте ошибки|Please fix the errors
Saqlandi!|Сохранено!|Saved!
Xotira to'ldi. Kichikroq rasm tanlang.|Память заполнена. Выберите изображение поменьше.|Storage is full. Choose a smaller image.
Taklifnoma|Приглашение|Invitation
Tadbir|Событие|Event
Sizni quvonchli kunimizda ko'rishdan baxtiyormiz!|Будем счастливы видеть вас в наш радостный день!|We would be delighted to see you on our happy day!
Sana tanlanmagan|Дата не выбрана|No date selected
Xaritada ko'rish|Показать на карте|View on map
Javobingiz|Ваш ответ|Your response
Ismingiz|Ваше имя|Your name
Telefon (+998...)|Телефон (+998...)|Phone (+998...)
Kelaman|Приду|I will come
Qatnasha olmayman|Не смогу прийти|I can't attend
Izoh|Комментарий|Comment
Yuborish|Отправить|Send
Ota-onalar:|Родители:|Parents:
kun|дн.|days
soat|час.|hours
daqiqa|мин.|min
soniya|сек.|sec
Tadbir boshlandi!|Событие началось!|The event has started!
Sizga taklifnoma bor|Вам пришло приглашение|You have an invitation
Ochish|Открыть|Open
Ulashish / Nusxa|Поделиться / Копировать|Share / Copy
Taklifnoma topilmadi yoki havola buzilgan.|Приглашение не найдено или ссылка повреждена.|Invitation not found or the link is broken.
Yangi yaratish|Создать новое|Create new
Havola nusxalandi|Ссылка скопирована|Link copied
Havolani nusxalang:|Скопируйте ссылку:|Copy the link:
Havola:|Ссылка:|Link:
Ismingizni kiriting|Введите своё имя|Enter your name
Telefon raqami noto'g'ri|Неверный номер телефона|Invalid phone number
Javobingiz yuborildi. Rahmat!|Ваш ответ отправлен. Спасибо!|Your response was sent. Thank you!
PNG yaratib bo'lmadi (internet kerak)|Не удалось создать PNG (нужен интернет)|Could not create PNG (internet required)
PDF yaratib bo'lmadi (internet kerak)|Не удалось создать PDF (нужен интернет)|Could not create PDF (internet required)
Mening taklifnomalarim|Мои приглашения|My invitations
Yangi taklifnoma|Новое приглашение|New invitation
Sevimlilar|Избранное|Favorites
RSVP javoblari|Ответы RSVP|RSVP responses
Jami|Всего|Total
Faol|Активные|Active
Ko'rishlar|Просмотры|Views
Barchasi|Все|All
Tugagan|Завершённые|Ended
Nomsiz|Без названия|Untitled
Tadbir:|Событие:|Event:
Yaratilgan:|Создано:|Created:
Ko'rishlar:|Просмотры:|Views:
Nusxa|Копия|Copy
Ulashish|Поделиться|Share
O'chirish|Удалить|Delete
Hali taklifnoma yo'q|Приглашений пока нет|No invitations yet
Birinchi taklifnomangizni 5 daqiqada yarating.|Создайте первое приглашение за 5 минут.|Create your first invitation in 5 minutes.
Shablon tanlash|Выбрать шаблон|Choose a template
Ism|Имя|Name
Telefon|Телефон|Phone
Javob|Ответ|Response
Soni|Кол-во|Guests
RSVP javoblari hozircha yo'q.|Ответов RSVP пока нет.|No RSVP responses yet.
Sevimli shablonlar yo'q.|Избранных шаблонов нет.|No favorite templates.
O'chirildi|Удалено|Deleted
Nusxa olindi|Копия создана|Copied
Bu taklifnomani o'chirishni tasdiqlaysizmi?|Подтвердите удаление этого приглашения?|Delete this invitation?
Demo rejim: Firebase ulanmagan. Ma'lumotlar faqat shu brauzerda saqlanadi, bu xavfsiz autentifikatsiya emas.|Демо-режим: Firebase не подключён. Данные хранятся только в этом браузере — это не безопасная аутентификация.|Demo mode: Firebase is not connected. Data is stored only in this browser — this is not secure authentication.
Email|Эл. почта|Email
Parol|Пароль|Password
Parolni ko'rsatish|Показать пароль|Show password
Hisobingiz yo'qmi?|Нет аккаунта?|No account?
Hisobingiz bormi?|Уже есть аккаунт?|Already have an account?
Ro'yxatdan o'tish|Регистрация|Sign up
Familiya|Фамилия|Last name
Parolni tasdiqlang|Подтвердите пароль|Confirm password
Foydalanish shartlariga roziman|Я согласен с условиями использования|I agree to the terms of use
Email formati noto'g'ri|Неверный формат email|Invalid email format
Parol kamida 6 belgi bo'lsin|Пароль — не менее 6 символов|Password must be at least 6 characters
Ism va familiyani kiriting|Введите имя и фамилию|Enter first and last name
Telefon formati noto'g'ri|Неверный формат телефона|Invalid phone format
Parollar mos emas|Пароли не совпадают|Passwords do not match
Shartlarga rozilik kerak|Необходимо согласие с условиями|You must accept the terms
Brauzer xavfsiz kontekstni talab qiladi (https yoki localhost)|Браузеру нужен безопасный контекст (https или localhost)|The browser requires a secure context (https or localhost)
Bu email ro'yxatdan o'tgan|Этот email уже зарегистрирован|This email is already registered
Ro'yxatdan o'tdingiz (demo)|Вы зарегистрировались (демо)|You are signed up (demo)
Email yoki parol noto'g'ri|Неверный email или пароль|Wrong email or password
Xush kelibsiz!|Добро пожаловать!|Welcome!
`;
const D={},P=[];
RAW.trim().split('\n').forEach(l=>{const p=l.split('|');if(p.length<3)return;const k=p[0].trim();D[k]={ru:p[1].trim(),en:p[2].trim()};if(k.slice(-1)===':')P.push(k)});
TK.tr=s=>{
 if(lang==='uz'||typeof s!=='string')return s;
 const m=s.match(/^([\s♥♡✦◐☰]*)([\s\S]*?)([\s✦]*)$/),a=m[1],c=m[2],z=m[3];if(!c)return s;
 if(D[c])return a+D[c][lang]+z;
 const pr=c.match(/^([\d\s\u00a0\u202f]+)so'm$/);if(pr)return a+pr[1].trim()+(lang==='ru'?' сум':' UZS')+z;
 for(const k of P)if(c.indexOf(k)===0)return a+D[k][lang]+c.slice(k.length)+z;
 return s};
if(typeof document==='undefined')return;
if(!document.getElementById('ef'))sessionStorage.removeItem('keep');
const _c=window.confirm,_p=window.prompt;window.confirm=s=>_c(TK.tr(s));window.prompt=(s,v)=>_p(TK.tr(s),v);
if(TK.toast){const t0=TK.toast;TK.toast=(m,e)=>t0(TK.tr(m),e)}
document.documentElement.lang=lang;
const sel=document.createElement('select');sel.id='lang';sel.setAttribute('aria-label','Til');sel.style.cssText='width:auto;padding:6px';
[['uz',"O'zbekcha"],['ru','Русский'],['en','English']].forEach(x=>{const o=document.createElement('option');o.value=x[0];o.textContent=x[1];if(x[0]===lang)o.selected=true;sel.append(o)});
sel.onchange=()=>{TK.store.set('lang',sel.value);sessionStorage.setItem('keep','1');location.reload()};
const lk=document.getElementById('lk');
if(lk)lk.insertBefore(sel,lk.querySelector('#thm'));else{sel.style.cssText+=';position:fixed;top:8px;right:8px;z-index:150';document.body.append(sel)}
const SK={SCRIPT:1,STYLE:1,TEXTAREA:1};
function walk(n){
 if(n.nodeType===3){const v=TK.tr(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;return}
 if(n.nodeType!==1||SK[n.tagName])return;
 ['placeholder','aria-label','title'].forEach(a=>{if(n.hasAttribute(a)){const o=n.getAttribute(a),v=TK.tr(o);if(v!==o)n.setAttribute(a,v)}});
 n.childNodes.forEach(walk)}
walk(document.body);
document.title=document.title.split(' — ').map(TK.tr).join(' — ');
new MutationObserver(ms=>ms.forEach(m=>{m.addedNodes.forEach(walk);if(m.type==='characterData')walk(m.target)})).observe(document.body,{childList:true,subtree:true,characterData:true});
})();
