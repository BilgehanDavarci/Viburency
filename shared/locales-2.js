// UI text: one line per key, in the order of VIBURENCY_KEYS (shared/i18n.js)
var VIBURENCY_LOCALES = typeof VIBURENCY_LOCALES === 'object' ? VIBURENCY_LOCALES : {};
Object.assign(VIBURENCY_LOCALES, {
zh: `
浅色 / 深色主题
实时汇率
刷新汇率
加载中...
正在获取欧洲央行最新汇率...
显示设置
隐藏设置
重新加载扩展
语言
原货币
目标货币
换算为 {code}
搜索货币（如 {examples}）...
交换原货币和目标货币
显示格式
替换为 {code}（{sample}）
{code} 在前：{sample}
小数精度
保留两位小数（{sample}）
取整（{sample}）
固定提示框
悬停延迟（秒）
立即固定快捷键
Ctrl + Q（默认）
自定义键盘快捷键
快捷键
点击此处，然后按下快捷键
请用 Ctrl、Alt 或 Shift 搭配一个按键。将鼠标悬停在价格上即可使用。
将鼠标悬停在价格上并按此快捷键即可固定。
按下快捷键即可保存。在此之前 Ctrl + Q 仍然有效。
请用 Ctrl、Alt 或 Shift 搭配一个按键。浏览器保留的快捷键可能无法使用。
已保存。将鼠标悬停在价格上并按此快捷键即可固定。
功能
自动识别网页货币
悬停时显示换算结果
快速换算测试
交换换算方向
{code} 价格（如 100）
留空则使用今日汇率
已缓存日期：{count}
清除缓存
无法获取汇率
刷新以重新获取 {pair} 汇率
更新中...
缓存数据
没有匹配的货币
请输入有效的 {code} 价格。
正在查询汇率...
无法获取该日期的汇率。
实时（{date}）
{date} 的汇率
检测到多种货币
Viburency 应从哪种货币换算？
关闭
{from} → {to} 换算
原价：
折合 {code}：
汇率日期：
汇率：
今天（实时汇率）
拖动以移动
关闭固定的换算
黄金（金衡盎司）
白银（金衡盎司）
黄金（克）
白银（克）
已固定的 {from} 到 {to} 换算
搜索语言...
没有匹配的语言
`,
vi: `
Giao diện sáng / tối
Tỷ giá trực tiếp
Làm mới tỷ giá
Đang tải...
Đang lấy tỷ giá ECB mới nhất...
Hiện cài đặt
Ẩn cài đặt
Tải lại tiện ích
Ngôn ngữ
Đổi từ
Đổi sang
Đổi sang {code}
Tìm tiền tệ (vd. {examples})...
Hoán đổi hai loại tiền
Định dạng hiển thị
Thay bằng {code} ({sample})
{code} trước: {sample}
Độ chính xác thập phân
2 chữ số thập phân ({sample})
Làm tròn ({sample})
Ghim chú giải
Thời gian chờ khi rê chuột (giây)
Ghim ngay bằng
Ctrl + Q (mặc định)
Phím tắt tùy chỉnh
Phím tắt
Nhấp vào đây rồi nhấn phím tắt
Dùng Ctrl, Alt hoặc Shift cùng một phím. Rê chuột lên giá để sử dụng.
Rê chuột lên giá và nhấn phím tắt này để ghim.
Nhấn phím tắt để lưu. Ctrl + Q vẫn dùng được cho đến lúc đó.
Dùng Ctrl, Alt hoặc Shift cùng một phím. Phím tắt dành riêng cho trình duyệt có thể không dùng được.
Đã lưu. Rê chuột lên giá và nhấn phím tắt này để ghim.
Tính năng
Tự nhận diện tiền tệ của trang
Hiện quy đổi khi rê chuột
Thử quy đổi nhanh
Đảo chiều quy đổi
Giá bằng {code} (vd. 100)
Để trống để dùng tỷ giá hôm nay
Số ngày đã lưu: {count}
Xóa bộ nhớ đệm
Không có tỷ giá
Làm mới để thử lại tỷ giá {pair}
Đang cập nhật...
Giá trị đã lưu
Không tìm thấy tiền tệ phù hợp
Vui lòng nhập giá hợp lệ bằng {code}.
Đang tra tỷ giá...
Không lấy được tỷ giá của ngày này.
Trực tiếp ({date})
Tỷ giá ngày {date}
Phát hiện nhiều loại tiền
Viburency nên quy đổi từ loại tiền nào?
Bỏ qua
Quy đổi {from} → {to}
Giá gốc:
Tương đương {code}:
Ngày tỷ giá:
Tỷ giá:
Hôm nay (tỷ giá trực tiếp)
Kéo để di chuyển
Đóng quy đổi đã ghim
Vàng (ounce troy)
Bạc (ounce troy)
Vàng (gam)
Bạc (gam)
Quy đổi đã ghim từ {from} sang {to}
Tìm ngôn ngữ...
Không tìm thấy ngôn ngữ phù hợp
`,
cs: `
Světlý / tmavý motiv
Aktuální směnný kurz
Obnovit kurz
Načítání...
Získávání nejnovějších kurzů ECB...
Zobrazit nastavení
Skrýt nastavení
Znovu načíst rozšíření
Jazyk
Převést z
Převést na
Převést na {code}
Hledat měnu (např. {examples})...
Prohodit měny
Formát zobrazení
Nahradit za {code} ({sample})
Nejprve {code}: {sample}
Desetinná přesnost
2 desetinná místa ({sample})
Zaokrouhleno ({sample})
Připnutí bubliny
Prodleva po najetí (sekundy)
Okamžitě připnout pomocí
Ctrl + Q (výchozí)
Vlastní klávesová zkratka
Zkratka
Klikněte sem a stiskněte zkratku
Použijte Ctrl, Alt nebo Shift s klávesou. Pro použití najeďte na cenu.
Najeďte na cenu a stisknutím této zkratky ji připněte.
Stiskněte zkratku pro uložení. Do té doby platí Ctrl + Q.
Použijte Ctrl, Alt nebo Shift s klávesou. Zkratky vyhrazené prohlížečem nemusí fungovat.
Uloženo. Najeďte na cenu a stisknutím této zkratky ji připněte.
Funkce
Rozpoznat měnu stránky
Zobrazit převod po najetí
Rychlý test převodu
Obrátit směr převodu
Cena v {code} (např. 100)
Pro dnešní kurz nechte prázdné
Data v mezipaměti: {count}
Vymazat mezipaměť
Kurz není dostupný
Obnovením zkuste znovu kurz {pair}
Aktualizace...
Hodnota z mezipaměti
Žádná odpovídající měna
Zadejte platnou cenu v {code}.
Vyhledávání kurzu...
Kurz pro toto datum se nepodařilo získat.
Aktuální ({date})
Kurz ke dni {date}
Nalezeno více měn
Ze které měny má Viburency převádět?
Zavřít
Převod {from} → {to}
Původní cena:
Ekvivalent v {code}:
Datum kurzu:
Směnný kurz:
Dnes (aktuální kurz)
Přesunete tažením
Zavřít připnutý převod
Zlato (trojská unce)
Stříbro (trojská unce)
Zlato (gram)
Stříbro (gram)
Připnutý převod z {from} na {to}
Hledat jazyk...
Žádný odpovídající jazyk
`,
id: `
Tema terang / gelap
Kurs terkini
Perbarui kurs
Memuat...
Mengambil kurs ECB terbaru...
Tampilkan pengaturan
Sembunyikan pengaturan
Muat ulang ekstensi
Bahasa
Konversi dari
Konversi ke
Konversi ke {code}
Cari mata uang (mis. {examples})...
Tukar mata uang asal dan tujuan
Format tampilan
Ganti dengan {code} ({sample})
{code} dahulu: {sample}
Ketelitian desimal
2 desimal ({sample})
Dibulatkan ({sample})
Penyematan tooltip
Jeda saat kursor diarahkan (detik)
Sematkan langsung dengan
Ctrl + Q (bawaan)
Pintasan keyboard khusus
Pintasan
Klik di sini, lalu tekan pintasan Anda
Gunakan Ctrl, Alt, atau Shift dengan satu tombol. Arahkan kursor ke harga untuk memakainya.
Arahkan kursor ke harga dan tekan pintasan ini untuk menyematkannya.
Tekan pintasan untuk menyimpannya. Ctrl + Q tetap aktif sampai saat itu.
Gunakan Ctrl, Alt, atau Shift dengan satu tombol. Pintasan milik browser mungkin tidak tersedia.
Tersimpan. Arahkan kursor ke harga dan tekan pintasan ini untuk menyematkannya.
Fitur
Deteksi mata uang halaman otomatis
Tampilkan konversi saat kursor diarahkan
Uji konversi cepat
Balik arah konversi
Harga dalam {code} (mis. 100)
Kosongkan untuk kurs hari ini
Tanggal tersimpan: {count}
Hapus cache
Kurs tidak tersedia
Perbarui untuk mencoba lagi kurs {pair}
Memperbarui...
Nilai tersimpan
Tidak ada mata uang yang cocok
Masukkan harga yang valid dalam {code}.
Mencari kurs...
Kurs untuk tanggal ini tidak dapat diambil.
Terkini ({date})
Kurs pada {date}
Beberapa mata uang terdeteksi
Dari mata uang mana Viburency harus mengonversi?
Tutup
Konversi {from} → {to}
Harga asli:
Setara {code}:
Tanggal kurs:
Kurs:
Hari ini (kurs terkini)
Seret untuk memindahkan
Tutup konversi tersemat
Emas (troy ons)
Perak (troy ons)
Emas (gram)
Perak (gram)
Konversi tersemat dari {from} ke {to}
Cari bahasa...
Tidak ada bahasa yang cocok
`,
ko: `
밝은 / 어두운 테마
실시간 환율
환율 새로고침
불러오는 중...
ECB 최신 환율을 가져오는 중...
설정 보기
설정 숨기기
확장 프로그램 다시 로드
언어
변환할 통화
변환 대상 통화
{code}(으)로 변환
통화 검색 (예: {examples})...
두 통화 바꾸기
표시 형식
{code}(으)로 바꾸기 ({sample})
{code} 먼저: {sample}
소수점 자릿수
소수점 2자리 ({sample})
반올림 ({sample})
툴팁 고정
마우스 올림 지연 시간 (초)
즉시 고정 단축키
Ctrl + Q (기본값)
사용자 지정 단축키
단축키
여기를 클릭한 뒤 단축키를 누르세요
Ctrl, Alt 또는 Shift를 다른 키와 함께 사용하세요. 가격에 마우스를 올려 사용합니다.
가격에 마우스를 올리고 이 단축키를 누르면 고정됩니다.
저장할 단축키를 누르세요. 그전까지는 Ctrl + Q가 작동합니다.
Ctrl, Alt 또는 Shift를 다른 키와 함께 사용하세요. 브라우저 예약 단축키는 사용하지 못할 수 있습니다.
저장했습니다. 가격에 마우스를 올리고 이 단축키를 누르면 고정됩니다.
기능
페이지 통화 자동 감지
마우스를 올리면 변환 결과 표시
빠른 변환 테스트
변환 방향 바꾸기
{code} 가격 (예: 100)
오늘 환율은 비워 두세요
저장된 날짜: {count}
캐시 지우기
환율을 사용할 수 없음
새로고침하여 {pair} 환율을 다시 시도하세요
업데이트 중...
저장된 값
일치하는 통화가 없습니다
올바른 {code} 가격을 입력하세요.
환율을 조회하는 중...
이 날짜의 환율을 가져올 수 없습니다.
실시간 ({date})
{date} 환율
여러 통화가 감지됨
Viburency가 어떤 통화에서 변환할까요?
닫기
{from} → {to} 변환
원래 가격:
{code} 환산액:
환율 기준일:
환율:
오늘 (실시간 환율)
끌어서 이동
고정한 변환 닫기
금 (트로이온스)
은 (트로이온스)
금 (그램)
은 (그램)
고정한 {from} → {to} 변환
언어 검색...
일치하는 언어가 없습니다
`,
uk: `
Світла / темна тема
Поточний курс
Оновити курс
Завантаження...
Отримання останніх курсів ЄЦБ...
Показати налаштування
Сховати налаштування
Перезавантажити розширення
Мова
Конвертувати з
Конвертувати в
Конвертувати в {code}
Пошук валюти (напр. {examples})...
Поміняти валюти місцями
Формат відображення
Замінювати на {code} ({sample})
Спочатку {code}: {sample}
Точність
2 знаки після коми ({sample})
Округлювати ({sample})
Закріплення підказки
Затримка при наведенні (секунди)
Миттєво закріплювати за
Ctrl + Q (типово)
Власне сполучення клавіш
Сполучення
Натисніть тут, потім сполучення клавіш
Використовуйте Ctrl, Alt або Shift із клавішею. Наведіть на ціну, щоб застосувати.
Наведіть на ціну й натисніть це сполучення, щоб закріпити її.
Натисніть сполучення, щоб зберегти його. До того діє Ctrl + Q.
Використовуйте Ctrl, Alt або Shift із клавішею. Сполучення, зайняті браузером, можуть не працювати.
Збережено. Наведіть на ціну й натисніть це сполучення, щоб закріпити її.
Функції
Визначати валюту сторінки
Показувати конвертацію при наведенні
Швидкий конвертер
Змінити напрямок конвертації
Ціна в {code} (напр. 100)
Залиште порожнім для сьогоднішнього курсу
Дат у кеші: {count}
Очистити кеш
Курс недоступний
Оновіть, щоб знову запросити курс {pair}
Оновлення...
Значення з кешу
Відповідних валют немає
Введіть правильну ціну в {code}.
Пошук курсу...
Не вдалося отримати курс на цю дату.
Зараз ({date})
Курс на {date}
Виявлено кілька валют
З якої валюти Viburency має конвертувати?
Закрити
Конвертація {from} → {to}
Початкова ціна:
Еквівалент у {code}:
Дата курсу:
Курс:
Сьогодні (поточний курс)
Перетягніть, щоб перемістити
Закрити закріплену конвертацію
Золото (тройська унція)
Срібло (тройська унція)
Золото (грам)
Срібло (грам)
Закріплена конвертація з {from} в {to}
Пошук мови...
Відповідних мов немає
`,
hu: `
Világos / sötét téma
Élő árfolyam
Árfolyam frissítése
Betöltés...
A legfrissebb EKB-árfolyamok lekérése...
Beállítások megjelenítése
Beállítások elrejtése
Bővítmény újratöltése
Nyelv
Átváltás ebből
Átváltás erre
Átváltás erre: {code}
Pénznem keresése (pl. {examples})...
Pénznemek felcserélése
Megjelenítési formátum
Csere erre: {code} ({sample})
Elöl {code}: {sample}
Tizedesek
2 tizedes ({sample})
Kerekítve ({sample})
Buborék rögzítése
Várakozás rámutatáskor (másodperc)
Azonnali rögzítés ezzel
Ctrl + Q (alapértelmezett)
Egyéni billentyűparancs
Billentyűparancs
Kattintson ide, majd nyomja le a parancsot
Használja a Ctrl, Alt vagy Shift billentyűt egy másikkal. Mutasson egy árra a használathoz.
Mutasson egy árra, és nyomja le ezt a parancsot a rögzítéshez.
Nyomjon le egy parancsot a mentéshez. Addig a Ctrl + Q működik.
Használja a Ctrl, Alt vagy Shift billentyűt egy másikkal. A böngésző foglalt parancsai nem biztos, hogy működnek.
Mentve. Mutasson egy árra, és nyomja le ezt a parancsot a rögzítéshez.
Funkciók
Az oldal pénznemének felismerése
Átváltás mutatása rámutatáskor
Gyors átváltási próba
Átváltás irányának megfordítása
Ár ebben: {code} (pl. 100)
A mai árfolyamhoz hagyja üresen
Tárolt dátumok: {count}
Gyorsítótár törlése
Az árfolyam nem elérhető
Frissítsen a(z) {pair} árfolyam újrapróbálásához
Frissítés...
Tárolt érték
Nincs egyező pénznem
Adjon meg érvényes árat ebben: {code}.
Árfolyam keresése...
Ehhez a dátumhoz nem sikerült árfolyamot lekérni.
Élő ({date})
Árfolyam: {date}
Több pénznem található
Melyik pénznemből váltson át a Viburency?
Bezárás
{from} → {to} átváltás
Eredeti ár:
Összeg ebben: {code}:
Árfolyam dátuma:
Árfolyam:
Ma (élő árfolyam)
Húzza az áthelyezéshez
Rögzített átváltás bezárása
Arany (troy uncia)
Ezüst (troy uncia)
Arany (gramm)
Ezüst (gramm)
Rögzített átváltás: {from} → {to}
Nyelv keresése...
Nincs egyező nyelv
`,
ar: `
المظهر الفاتح / الداكن
سعر الصرف المباشر
تحديث سعر الصرف
جارٍ التحميل...
جارٍ جلب أحدث أسعار البنك المركزي الأوروبي...
إظهار الإعدادات
إخفاء الإعدادات
إعادة تحميل الإضافة
اللغة
التحويل من
التحويل إلى
التحويل إلى {code}
ابحث عن عملة (مثل {examples})...
تبديل العملتين
تنسيق العرض
الاستبدال بـ {code} ‏({sample})
‏{code} أولاً: {sample}
دقة الكسور العشرية
منزلتان عشريتان ({sample})
مقرّب ({sample})
تثبيت التلميح
مهلة التمرير (بالثواني)
التثبيت الفوري بواسطة
Ctrl + Q (الافتراضي)
اختصار لوحة مفاتيح مخصص
الاختصار
انقر هنا ثم اضغط الاختصار
استخدم Ctrl أو Alt أو Shift مع مفتاح. مرّر فوق سعر لاستخدامه.
مرّر فوق سعر واضغط هذا الاختصار لتثبيته.
اضغط اختصاراً لحفظه. يبقى Ctrl + Q فعالاً حتى ذلك الحين.
استخدم Ctrl أو Alt أو Shift مع مفتاح. قد لا تتوفر الاختصارات المحجوزة للمتصفح.
تم الحفظ. مرّر فوق سعر واضغط هذا الاختصار لتثبيته.
الميزات
اكتشاف عملة الصفحة تلقائياً
إظهار التحويل عند التمرير
تجربة التحويل السريع
عكس اتجاه التحويل
السعر بعملة {code} (مثل 100)
اتركه فارغاً لسعر اليوم
التواريخ المخزنة: {count}
مسح الذاكرة المؤقتة
السعر غير متوفر
حدّث لإعادة محاولة سعر {pair}
جارٍ التحديث...
قيمة مخزنة
لا توجد عملات مطابقة
يرجى إدخال سعر صحيح بعملة {code}.
جارٍ البحث عن سعر الصرف...
تعذر جلب السعر لهذا التاريخ.
مباشر ({date})
السعر بتاريخ {date}
تم اكتشاف عدة عملات
من أي عملة يجب أن يحوّل Viburency؟
إغلاق
تحويل {from} → {to}
السعر الأصلي:
المعادل بعملة {code}:
تاريخ السعر:
سعر الصرف:
اليوم (سعر مباشر)
اسحب للتحريك
إغلاق التحويل المثبت
ذهب (أونصة تروي)
فضة (أونصة تروي)
ذهب (غرام)
فضة (غرام)
تحويل مثبت من {from} إلى {to}
ابحث عن لغة...
لا توجد لغات مطابقة
`,
sv: `
Ljust / mörkt tema
Aktuell växelkurs
Uppdatera växelkursen
Läser in...
Hämtar senaste ECB-kurserna...
Visa inställningar
Dölj inställningar
Läs in tillägget igen
Språk
Omvandla från
Omvandla till
Omvandla till {code}
Sök valuta (t.ex. {examples})...
Byt plats på valutorna
Visningsformat
Ersätt med {code} ({sample})
{code} först: {sample}
Decimaler
2 decimaler ({sample})
Avrundat ({sample})
Fästa tipsrutan
Fördröjning vid pekning (sekunder)
Fäst direkt med
Ctrl + Q (standard)
Eget kortkommando
Kortkommando
Klicka här och tryck på ditt kortkommando
Använd Ctrl, Alt eller Skift med en tangent. Peka på ett pris för att använda det.
Peka på ett pris och tryck på kortkommandot för att fästa det.
Tryck på ett kortkommando för att spara det. Ctrl + Q gäller tills dess.
Använd Ctrl, Alt eller Skift med en tangent. Webbläsarens reserverade kommandon kanske inte fungerar.
Sparat. Peka på ett pris och tryck på kortkommandot för att fästa det.
Funktioner
Identifiera sidans valuta
Visa omvandling vid pekning
Snabbtest av omvandling
Byt omvandlingsriktning
Pris i {code} (t.ex. 100)
Lämna tomt för dagens kurs
Sparade datum: {count}
Rensa cache
Kursen är inte tillgänglig
Uppdatera för att försöka hämta {pair} igen
Uppdaterar...
Sparat värde
Inga matchande valutor
Ange ett giltigt pris i {code}.
Söker växelkurs...
Kunde inte hämta kursen för det datumet.
Aktuell ({date})
Kurs den {date}
Flera valutor hittades
Vilken valuta ska Viburency omvandla från?
Stäng
Omvandling {from} → {to}
Ursprungligt pris:
Motsvarande i {code}:
Kursdatum:
Växelkurs:
I dag (aktuell kurs)
Dra för att flytta
Stäng fäst omvandling
Guld (troy ounce)
Silver (troy ounce)
Guld (gram)
Silver (gram)
Fäst omvandling från {from} till {to}
Sök språk...
Inga matchande språk
`,
el: `
Φωτεινό / σκοτεινό θέμα
Τρέχουσα ισοτιμία
Ανανέωση ισοτιμίας
Φόρτωση...
Λήψη των τελευταίων ισοτιμιών της ΕΚΤ...
Εμφάνιση ρυθμίσεων
Απόκρυψη ρυθμίσεων
Επαναφόρτωση επέκτασης
Γλώσσα
Μετατροπή από
Μετατροπή σε
Μετατροπή σε {code}
Αναζήτηση νομίσματος (π.χ. {examples})...
Εναλλαγή νομισμάτων
Μορφή εμφάνισης
Αντικατάσταση με {code} ({sample})
Πρώτα {code}: {sample}
Ακρίβεια δεκαδικών
2 δεκαδικά ({sample})
Στρογγυλοποίηση ({sample})
Καρφίτσωμα αναδυόμενης ετικέτας
Καθυστέρηση κατάδειξης (δευτερόλεπτα)
Άμεσο καρφίτσωμα με
Ctrl + Q (προεπιλογή)
Προσαρμοσμένη συντόμευση
Συντόμευση
Κάντε κλικ εδώ και πατήστε τη συντόμευση
Χρησιμοποιήστε Ctrl, Alt ή Shift με ένα πλήκτρο. Δείξτε μια τιμή για χρήση.
Δείξτε μια τιμή και πατήστε τη συντόμευση για καρφίτσωμα.
Πατήστε μια συντόμευση για αποθήκευση. Ως τότε ισχύει το Ctrl + Q.
Χρησιμοποιήστε Ctrl, Alt ή Shift με ένα πλήκτρο. Οι δεσμευμένες συντομεύσεις του προγράμματος περιήγησης ίσως δεν λειτουργούν.
Αποθηκεύτηκε. Δείξτε μια τιμή και πατήστε τη συντόμευση για καρφίτσωμα.
Λειτουργίες
Αυτόματη ανίχνευση νομίσματος σελίδας
Εμφάνιση μετατροπής κατά την κατάδειξη
Γρήγορη δοκιμή μετατροπής
Αντιστροφή κατεύθυνσης
Τιμή σε {code} (π.χ. 100)
Αφήστε κενό για τη σημερινή ισοτιμία
Αποθηκευμένες ημερομηνίες: {count}
Εκκαθάριση cache
Η ισοτιμία δεν είναι διαθέσιμη
Ανανεώστε για νέα προσπάθεια στην ισοτιμία {pair}
Ενημέρωση...
Αποθηκευμένη τιμή
Δεν βρέθηκαν νομίσματα
Εισαγάγετε έγκυρη τιμή σε {code}.
Αναζήτηση ισοτιμίας...
Δεν ήταν δυνατή η λήψη ισοτιμίας για αυτή την ημερομηνία.
Τώρα ({date})
Ισοτιμία της {date}
Εντοπίστηκαν πολλά νομίσματα
Από ποιο νόμισμα να μετατρέπει το Viburency;
Κλείσιμο
Μετατροπή {from} → {to}
Αρχική τιμή:
Αντίστοιχο σε {code}:
Ημερομηνία ισοτιμίας:
Ισοτιμία:
Σήμερα (τρέχουσα ισοτιμία)
Σύρετε για μετακίνηση
Κλείσιμο καρφιτσωμένης μετατροπής
Χρυσός (ουγγιά troy)
Ασήμι (ουγγιά troy)
Χρυσός (γραμμάριο)
Ασήμι (γραμμάριο)
Καρφιτσωμένη μετατροπή από {from} σε {to}
Αναζήτηση γλώσσας...
Δεν βρέθηκαν γλώσσες
`,
ro: `
Temă luminoasă / întunecată
Curs valutar în timp real
Actualizează cursul
Se încarcă...
Se preiau cele mai noi cursuri BCE...
Afișează setările
Ascunde setările
Reîncarcă extensia
Limbă
Convertește din
Convertește în
Convertește în {code}
Caută o monedă (ex. {examples})...
Inversează monedele
Format de afișare
Înlocuiește cu {code} ({sample})
Întâi {code}: {sample}
Precizie zecimală
2 zecimale ({sample})
Rotunjit ({sample})
Fixarea indiciului
Întârziere la trecerea cursorului (secunde)
Fixează imediat cu
Ctrl + Q (implicit)
Scurtătură personalizată
Scurtătură
Clic aici, apoi apasă scurtătura
Folosește Ctrl, Alt sau Shift cu o tastă. Treci peste un preț pentru a o folosi.
Treci peste un preț și apasă scurtătura pentru a-l fixa.
Apasă o scurtătură pentru a o salva. Până atunci rămâne activă Ctrl + Q.
Folosește Ctrl, Alt sau Shift cu o tastă. Scurtăturile rezervate de browser pot să nu funcționeze.
Salvat. Treci peste un preț și apasă scurtătura pentru a-l fixa.
Funcții
Detectează moneda paginii
Arată conversia la trecerea cursorului
Test de conversie rapidă
Inversează sensul conversiei
Preț în {code} (ex. 100)
Lasă gol pentru cursul de azi
Date în cache: {count}
Golește cache-ul
Curs indisponibil
Actualizează pentru a reîncerca cursul {pair}
Se actualizează...
Valoare din cache
Nicio monedă găsită
Introdu un preț valid în {code}.
Se caută cursul...
Nu s-a putut obține cursul pentru această dată.
Timp real ({date})
Cursul din {date}
Au fost detectate mai multe monede
Din ce monedă să convertească Viburency?
Închide
Conversie {from} → {to}
Preț original:
Echivalent în {code}:
Data cursului:
Curs valutar:
Astăzi (curs în timp real)
Trage pentru a muta
Închide conversia fixată
Aur (uncie troy)
Argint (uncie troy)
Aur (gram)
Argint (gram)
Conversie fixată din {from} în {to}
Caută o limbă...
Nicio limbă găsită
`,
he: `
ערכת נושא בהירה / כהה
שער חליפין עדכני
רענון שער החליפין
טוען...
מביא את שערי הבנק המרכזי האירופי העדכניים...
הצגת ההגדרות
הסתרת ההגדרות
טעינה מחדש של התוסף
שפה
המרה מ־
המרה ל־
המרה ל־{code}
חיפוש מטבע (למשל {examples})...
החלפה בין המטבעות
תבנית תצוגה
החלפה ב־{code} ‏({sample})
‏{code} תחילה: {sample}
דיוק עשרוני
2 ספרות עשרוניות ({sample})
מעוגל ({sample})
הצמדת חלונית המידע
השהיית ריחוף (שניות)
הצמדה מיידית באמצעות
Ctrl + Q (ברירת מחדל)
קיצור מקשים מותאם
קיצור
לחצו כאן ואז הקישו את הקיצור
השתמשו ב־Ctrl,‏ Alt או Shift עם מקש. רחפו מעל מחיר כדי להשתמש.
רחפו מעל מחיר והקישו את הקיצור כדי להצמיד.
הקישו קיצור כדי לשמור אותו. עד אז Ctrl + Q פעיל.
השתמשו ב־Ctrl,‏ Alt או Shift עם מקש. קיצורים השמורים לדפדפן עשויים לא לפעול.
נשמר. רחפו מעל מחיר והקישו את הקיצור כדי להצמיד.
תכונות
זיהוי אוטומטי של מטבע הדף
הצגת ההמרה בריחוף
בדיקת המרה מהירה
היפוך כיוון ההמרה
מחיר ב־{code} (למשל 100)
השאירו ריק לשער של היום
תאריכים שמורים: {count}
ניקוי המטמון
השער אינו זמין
רעננו כדי לנסות שוב את שער {pair}
מעדכן...
ערך מהמטמון
לא נמצאו מטבעות
הזינו מחיר תקין ב־{code}.
מחפש את שער החליפין...
לא ניתן היה להביא את השער לתאריך זה.
עדכני ({date})
שער בתאריך {date}
זוהו כמה מטבעות
מאיזה מטבע Viburency ימיר?
סגירה
המרה {from} → {to}
מחיר מקורי:
שווי ב־{code}:
תאריך השער:
שער חליפין:
היום (שער עדכני)
גררו להזזה
סגירת ההמרה המוצמדת
זהב (אונקיית טרוי)
כסף (אונקיית טרוי)
זהב (גרם)
כסף (גרם)
המרה מוצמדת מ־{from} ל־{to}
חיפוש שפה...
לא נמצאו שפות
`
});
