// UI text: one line per key, in the order of VIBURENCY_KEYS (shared/i18n.js)
var VIBURENCY_LOCALES = typeof VIBURENCY_LOCALES === 'object' ? VIBURENCY_LOCALES : {};
Object.assign(VIBURENCY_LOCALES, {
en: `
Light / dark theme
Live Exchange Rate
Refresh exchange rate
Loading...
Fetching latest ECB rates...
Show settings
Hide settings
Reload extension
Language
Convert from
Convert to
Convert to {code}
Search currency (e.g. {examples})...
Swap from and to currencies
Display Format
Replace with {code} ({sample})
{code} first: {sample}
Decimal Precision
2 Decimals ({sample})
Rounded ({sample})
Tooltip pinning
Hover delay (seconds)
Pin immediately with
Ctrl + Q (default)
Custom keyboard shortcut
Shortcut
Click here, then press your shortcut
Use Ctrl, Alt or Shift with a key. Hover a price to use it.
Hover a price and press this shortcut to pin it.
Press a shortcut to save it. Ctrl + Q stays active until then.
Use Ctrl, Alt or Shift with a key. Browser-reserved shortcuts may be unavailable.
Saved. Hover a price and press this shortcut to pin it.
Features
Auto-detect page currency
Show conversion tooltip on hover
Quick Converter Test
Swap conversion direction
Price in {code} (e.g. 100)
Leave empty for today's rate
Cached Dates: {count}
Clear Cache
Rate unavailable
Refresh to retry the {pair} rate
Updating...
Cached fallback
No matching currencies
Please enter a valid price in {code}.
Looking up exchange rate...
Could not fetch rate for this date.
Live ({date})
Rate on {date}
Multiple currencies detected
Which currency should Viburency convert from?
Dismiss
{from} → {to} Conversion
Original Price:
{code} Equivalent:
Rate Date:
Exchange Rate:
Today (Live Rate)
Drag to move
Close pinned conversion
Gold (troy oz)
Silver (troy oz)
Gold (gram)
Silver (gram)
Pinned {from} to {to} conversion
Search language...
No matching languages
`,
es: `
Tema claro / oscuro
Tipo de cambio en vivo
Actualizar tipo de cambio
Cargando...
Obteniendo los tipos más recientes del BCE...
Mostrar ajustes
Ocultar ajustes
Recargar extensión
Idioma
Convertir de
Convertir a
Convertir a {code}
Buscar moneda (p. ej. {examples})...
Intercambiar monedas de origen y destino
Formato de visualización
Reemplazar por {code} ({sample})
{code} primero: {sample}
Precisión decimal
2 decimales ({sample})
Redondeado ({sample})
Fijar ventana emergente
Retardo al pasar el cursor (segundos)
Fijar al instante con
Ctrl + Q (predeterminado)
Atajo de teclado personalizado
Atajo
Haz clic aquí y pulsa tu atajo
Usa Ctrl, Alt o Mayús con una tecla. Pasa el cursor sobre un precio para usarlo.
Pasa el cursor sobre un precio y pulsa este atajo para fijarlo.
Pulsa un atajo para guardarlo. Ctrl + Q sigue activo hasta entonces.
Usa Ctrl, Alt o Mayús con una tecla. Los atajos reservados del navegador pueden no funcionar.
Guardado. Pasa el cursor sobre un precio y pulsa este atajo para fijarlo.
Funciones
Detectar la moneda de la página
Mostrar la conversión al pasar el cursor
Prueba de conversión rápida
Invertir la conversión
Precio en {code} (p. ej. 100)
Déjalo vacío para el tipo de hoy
Fechas en caché: {count}
Borrar caché
Tipo no disponible
Actualiza para reintentar el tipo {pair}
Actualizando...
Valor en caché
No hay monedas coincidentes
Introduce un precio válido en {code}.
Consultando el tipo de cambio...
No se pudo obtener el tipo de esta fecha.
En vivo ({date})
Tipo del {date}
Se detectaron varias monedas
¿Desde qué moneda debe convertir Viburency?
Descartar
Conversión {from} → {to}
Precio original:
Equivalente en {code}:
Fecha del tipo:
Tipo de cambio:
Hoy (tipo en vivo)
Arrastra para mover
Cerrar conversión fijada
Oro (onza troy)
Plata (onza troy)
Oro (gramo)
Plata (gramo)
Conversión fijada de {from} a {to}
Buscar idioma...
No hay idiomas coincidentes
`,
de: `
Helles / dunkles Design
Aktueller Wechselkurs
Wechselkurs aktualisieren
Wird geladen...
Neueste EZB-Kurse werden abgerufen...
Einstellungen anzeigen
Einstellungen ausblenden
Erweiterung neu laden
Sprache
Umrechnen von
Umrechnen in
In {code} umrechnen
Währung suchen (z. B. {examples})...
Ausgangs- und Zielwährung tauschen
Anzeigeformat
Durch {code} ersetzen ({sample})
{code} zuerst: {sample}
Nachkommastellen
2 Nachkommastellen ({sample})
Gerundet ({sample})
Tooltip anheften
Verzögerung beim Überfahren (Sekunden)
Sofort anheften mit
Strg + Q (Standard)
Eigenes Tastenkürzel
Tastenkürzel
Hier klicken und Tastenkürzel drücken
Strg, Alt oder Umschalt mit einer Taste verwenden. Zum Nutzen über einen Preis fahren.
Über einen Preis fahren und dieses Kürzel drücken, um ihn anzuheften.
Zum Speichern ein Kürzel drücken. Bis dahin bleibt Strg + Q aktiv.
Strg, Alt oder Umschalt mit einer Taste verwenden. Vom Browser belegte Kürzel sind eventuell nicht verfügbar.
Gespeichert. Über einen Preis fahren und das Kürzel drücken, um ihn anzuheften.
Funktionen
Seitenwährung automatisch erkennen
Umrechnung beim Überfahren anzeigen
Schnellumrechner
Umrechnungsrichtung tauschen
Preis in {code} (z. B. 100)
Leer lassen für den heutigen Kurs
Gespeicherte Tage: {count}
Cache leeren
Kurs nicht verfügbar
Aktualisieren, um den Kurs {pair} erneut abzurufen
Wird aktualisiert...
Gespeicherter Wert
Keine passenden Währungen
Bitte einen gültigen Preis in {code} eingeben.
Wechselkurs wird gesucht...
Kurs für dieses Datum nicht abrufbar.
Aktuell ({date})
Kurs vom {date}
Mehrere Währungen erkannt
Aus welcher Währung soll Viburency umrechnen?
Schließen
Umrechnung {from} → {to}
Originalpreis:
Betrag in {code}:
Kursdatum:
Wechselkurs:
Heute (aktueller Kurs)
Zum Verschieben ziehen
Angeheftete Umrechnung schließen
Gold (Feinunze)
Silber (Feinunze)
Gold (Gramm)
Silber (Gramm)
Angeheftete Umrechnung von {from} in {to}
Sprache suchen...
Keine passenden Sprachen
`,
ja: `
ライト / ダークテーマ
現在の為替レート
為替レートを更新
読み込み中...
ECBの最新レートを取得中...
設定を表示
設定を隠す
拡張機能を再読み込み
言語
換算元
換算先
{code}に換算
通貨を検索（例: {examples}）...
換算元と換算先を入れ替える
表示形式
{code}に置き換える（{sample}）
{code}を先に表示: {sample}
小数点以下の桁数
小数点以下2桁（{sample}）
四捨五入（{sample}）
ツールチップの固定
ホバーの待ち時間（秒）
すぐに固定するキー
Ctrl + Q（既定）
キーボードショートカットを指定
ショートカット
ここをクリックしてキーを押してください
Ctrl、Alt、Shiftのいずれかとキーを組み合わせます。価格にカーソルを合わせて使います。
価格にカーソルを合わせてこのキーを押すと固定されます。
保存するキーを押してください。それまではCtrl + Qが有効です。
Ctrl、Alt、Shiftのいずれかとキーを組み合わせてください。ブラウザー予約のキーは使えない場合があります。
保存しました。価格にカーソルを合わせてこのキーを押すと固定されます。
機能
ページの通貨を自動検出
ホバー時に換算結果を表示
かんたん換算テスト
換算の向きを入れ替える
{code}の価格（例: 100）
空欄なら本日のレート
保存済みの日付: {count}
キャッシュを消去
レートを取得できません
更新して{pair}のレートを再取得してください
更新中...
キャッシュの値
該当する通貨がありません
{code}の正しい価格を入力してください。
為替レートを確認中...
この日付のレートを取得できませんでした。
最新（{date}）
{date}のレート
複数の通貨が見つかりました
Viburencyはどの通貨から換算しますか？
閉じる
{from} → {to} 換算
元の価格:
{code}換算額:
レートの日付:
為替レート:
本日（最新レート）
ドラッグで移動
固定した換算を閉じる
金（トロイオンス）
銀（トロイオンス）
金（グラム）
銀（グラム）
固定した{from}から{to}への換算
言語を検索...
該当する言語がありません
`,
fr: `
Thème clair / sombre
Taux de change en direct
Actualiser le taux de change
Chargement...
Récupération des derniers taux de la BCE...
Afficher les réglages
Masquer les réglages
Recharger l'extension
Langue
Convertir depuis
Convertir en
Convertir en {code}
Rechercher une devise (ex. {examples})...
Inverser les devises
Format d'affichage
Remplacer par {code} ({sample})
{code} en premier : {sample}
Précision décimale
2 décimales ({sample})
Arrondi ({sample})
Épinglage de l'info-bulle
Délai de survol (secondes)
Épingler immédiatement avec
Ctrl + Q (par défaut)
Raccourci clavier personnalisé
Raccourci
Cliquez ici, puis tapez votre raccourci
Utilisez Ctrl, Alt ou Maj avec une touche. Survolez un prix pour l'utiliser.
Survolez un prix et tapez ce raccourci pour l'épingler.
Tapez un raccourci pour l'enregistrer. Ctrl + Q reste actif en attendant.
Utilisez Ctrl, Alt ou Maj avec une touche. Certains raccourcis du navigateur peuvent être indisponibles.
Enregistré. Survolez un prix et tapez ce raccourci pour l'épingler.
Fonctionnalités
Détecter la devise de la page
Afficher la conversion au survol
Test de conversion rapide
Inverser le sens de conversion
Prix en {code} (ex. 100)
Laisser vide pour le taux du jour
Dates en cache : {count}
Vider le cache
Taux indisponible
Actualisez pour réessayer le taux {pair}
Mise à jour...
Valeur en cache
Aucune devise correspondante
Saisissez un prix valide en {code}.
Recherche du taux de change...
Impossible d'obtenir le taux à cette date.
En direct ({date})
Taux du {date}
Plusieurs devises détectées
Depuis quelle devise Viburency doit-il convertir ?
Ignorer
Conversion {from} → {to}
Prix d'origine :
Équivalent en {code} :
Date du taux :
Taux de change :
Aujourd'hui (taux en direct)
Glisser pour déplacer
Fermer la conversion épinglée
Or (once troy)
Argent (once troy)
Or (gramme)
Argent (gramme)
Conversion épinglée de {from} vers {to}
Rechercher une langue...
Aucune langue correspondante
`,
pt: `
Tema claro / escuro
Taxa de câmbio ao vivo
Atualizar taxa de câmbio
Carregando...
Buscando as taxas mais recentes do BCE...
Mostrar configurações
Ocultar configurações
Recarregar extensão
Idioma
Converter de
Converter para
Converter para {code}
Buscar moeda (ex.: {examples})...
Inverter as moedas
Formato de exibição
Substituir por {code} ({sample})
{code} primeiro: {sample}
Precisão decimal
2 casas decimais ({sample})
Arredondado ({sample})
Fixar janela de dica
Atraso ao passar o mouse (segundos)
Fixar imediatamente com
Ctrl + Q (padrão)
Atalho de teclado personalizado
Atalho
Clique aqui e pressione seu atalho
Use Ctrl, Alt ou Shift com uma tecla. Passe o mouse sobre um preço para usar.
Passe o mouse sobre um preço e pressione este atalho para fixá-lo.
Pressione um atalho para salvá-lo. Ctrl + Q continua ativo até lá.
Use Ctrl, Alt ou Shift com uma tecla. Atalhos reservados do navegador podem não funcionar.
Salvo. Passe o mouse sobre um preço e pressione este atalho para fixá-lo.
Recursos
Detectar a moeda da página
Mostrar conversão ao passar o mouse
Teste de conversão rápida
Inverter o sentido da conversão
Preço em {code} (ex.: 100)
Deixe vazio para a taxa de hoje
Datas em cache: {count}
Limpar cache
Taxa indisponível
Atualize para tentar novamente a taxa {pair}
Atualizando...
Valor em cache
Nenhuma moeda encontrada
Digite um preço válido em {code}.
Consultando a taxa de câmbio...
Não foi possível obter a taxa desta data.
Ao vivo ({date})
Taxa de {date}
Várias moedas detectadas
De qual moeda o Viburency deve converter?
Dispensar
Conversão {from} → {to}
Preço original:
Equivalente em {code}:
Data da taxa:
Taxa de câmbio:
Hoje (taxa ao vivo)
Arraste para mover
Fechar conversão fixada
Ouro (onça troy)
Prata (onça troy)
Ouro (grama)
Prata (grama)
Conversão fixada de {from} para {to}
Buscar idioma...
Nenhum idioma encontrado
`,
ru: `
Светлая / тёмная тема
Текущий курс
Обновить курс
Загрузка...
Получение последних курсов ЕЦБ...
Показать настройки
Скрыть настройки
Перезагрузить расширение
Язык
Конвертировать из
Конвертировать в
Конвертировать в {code}
Поиск валюты (напр. {examples})...
Поменять валюты местами
Формат отображения
Заменять на {code} ({sample})
Сначала {code}: {sample}
Точность
2 знака после запятой ({sample})
Округлять ({sample})
Закрепление подсказки
Задержка при наведении (секунды)
Мгновенно закреплять по
Ctrl + Q (по умолчанию)
Своё сочетание клавиш
Сочетание
Нажмите здесь, затем сочетание клавиш
Используйте Ctrl, Alt или Shift с клавишей. Наведите на цену, чтобы применить.
Наведите на цену и нажмите это сочетание, чтобы закрепить её.
Нажмите сочетание, чтобы сохранить его. До этого действует Ctrl + Q.
Используйте Ctrl, Alt или Shift с клавишей. Сочетания, занятые браузером, могут не работать.
Сохранено. Наведите на цену и нажмите это сочетание, чтобы закрепить её.
Функции
Определять валюту страницы
Показывать перевод при наведении
Быстрый конвертер
Изменить направление перевода
Цена в {code} (напр. 100)
Оставьте пустым для сегодняшнего курса
Дат в кэше: {count}
Очистить кэш
Курс недоступен
Обновите, чтобы снова запросить курс {pair}
Обновление...
Значение из кэша
Подходящих валют нет
Введите корректную цену в {code}.
Поиск курса...
Не удалось получить курс на эту дату.
Сейчас ({date})
Курс на {date}
Найдено несколько валют
Из какой валюты Viburency должен конвертировать?
Закрыть
Перевод {from} → {to}
Исходная цена:
Эквивалент в {code}:
Дата курса:
Курс:
Сегодня (текущий курс)
Перетащите, чтобы переместить
Закрыть закреплённый перевод
Золото (тройская унция)
Серебро (тройская унция)
Золото (грамм)
Серебро (грамм)
Закреплённый перевод из {from} в {to}
Поиск языка...
Подходящих языков нет
`,
it: `
Tema chiaro / scuro
Tasso di cambio in tempo reale
Aggiorna il tasso di cambio
Caricamento...
Recupero degli ultimi tassi BCE...
Mostra impostazioni
Nascondi impostazioni
Ricarica estensione
Lingua
Converti da
Converti in
Converti in {code}
Cerca valuta (es. {examples})...
Scambia le valute
Formato di visualizzazione
Sostituisci con {code} ({sample})
Prima {code}: {sample}
Precisione decimale
2 decimali ({sample})
Arrotondato ({sample})
Blocco del riquadro
Ritardo al passaggio (secondi)
Blocca subito con
Ctrl + Q (predefinito)
Scorciatoia personalizzata
Scorciatoia
Fai clic qui e premi la scorciatoia
Usa Ctrl, Alt o Maiusc con un tasto. Passa su un prezzo per usarla.
Passa su un prezzo e premi questa scorciatoia per bloccarlo.
Premi una scorciatoia per salvarla. Ctrl + Q resta attiva fino ad allora.
Usa Ctrl, Alt o Maiusc con un tasto. Le scorciatoie riservate del browser potrebbero non funzionare.
Salvata. Passa su un prezzo e premi questa scorciatoia per bloccarlo.
Funzioni
Rileva la valuta della pagina
Mostra la conversione al passaggio
Prova di conversione rapida
Inverti la conversione
Prezzo in {code} (es. 100)
Lascia vuoto per il tasso di oggi
Date in cache: {count}
Svuota cache
Tasso non disponibile
Aggiorna per riprovare il tasso {pair}
Aggiornamento...
Valore in cache
Nessuna valuta corrispondente
Inserisci un prezzo valido in {code}.
Ricerca del tasso di cambio...
Impossibile ottenere il tasso per questa data.
In tempo reale ({date})
Tasso del {date}
Rilevate più valute
Da quale valuta deve convertire Viburency?
Ignora
Conversione {from} → {to}
Prezzo originale:
Equivalente in {code}:
Data del tasso:
Tasso di cambio:
Oggi (tasso in tempo reale)
Trascina per spostare
Chiudi la conversione bloccata
Oro (oncia troy)
Argento (oncia troy)
Oro (grammo)
Argento (grammo)
Conversione bloccata da {from} a {to}
Cerca lingua...
Nessuna lingua corrispondente
`,
nl: `
Licht / donker thema
Actuele wisselkoers
Wisselkoers vernieuwen
Laden...
Nieuwste ECB-koersen ophalen...
Instellingen tonen
Instellingen verbergen
Extensie opnieuw laden
Taal
Omrekenen van
Omrekenen naar
Omrekenen naar {code}
Valuta zoeken (bijv. {examples})...
Valuta omwisselen
Weergave
Vervangen door {code} ({sample})
Eerst {code}: {sample}
Decimalen
2 decimalen ({sample})
Afgerond ({sample})
Tooltip vastzetten
Wachttijd bij aanwijzen (seconden)
Direct vastzetten met
Ctrl + Q (standaard)
Eigen sneltoets
Sneltoets
Klik hier en druk op je sneltoets
Gebruik Ctrl, Alt of Shift met een toets. Wijs een prijs aan om hem te gebruiken.
Wijs een prijs aan en druk op deze sneltoets om hem vast te zetten.
Druk op een sneltoets om die op te slaan. Tot dan blijft Ctrl + Q actief.
Gebruik Ctrl, Alt of Shift met een toets. Door de browser gereserveerde sneltoetsen werken mogelijk niet.
Opgeslagen. Wijs een prijs aan en druk op deze sneltoets om hem vast te zetten.
Functies
Valuta van de pagina herkennen
Omrekening tonen bij aanwijzen
Snelle omrekentest
Richting omdraaien
Prijs in {code} (bijv. 100)
Leeg laten voor de koers van vandaag
Datums in cache: {count}
Cache wissen
Koers niet beschikbaar
Vernieuw om de koers {pair} opnieuw op te halen
Bijwerken...
Waarde uit cache
Geen passende valuta
Voer een geldige prijs in {code} in.
Wisselkoers opzoeken...
Koers voor deze datum niet op te halen.
Actueel ({date})
Koers op {date}
Meerdere valuta gevonden
Vanuit welke valuta moet Viburency omrekenen?
Sluiten
Omrekening {from} → {to}
Oorspronkelijke prijs:
Bedrag in {code}:
Koersdatum:
Wisselkoers:
Vandaag (actuele koers)
Sleep om te verplaatsen
Vastgezette omrekening sluiten
Goud (troy ounce)
Zilver (troy ounce)
Goud (gram)
Zilver (gram)
Vastgezette omrekening van {from} naar {to}
Taal zoeken...
Geen passende talen
`,
pl: `
Motyw jasny / ciemny
Aktualny kurs wymiany
Odśwież kurs
Wczytywanie...
Pobieranie najnowszych kursów EBC...
Pokaż ustawienia
Ukryj ustawienia
Przeładuj rozszerzenie
Język
Przelicz z
Przelicz na
Przelicz na {code}
Szukaj waluty (np. {examples})...
Zamień waluty miejscami
Format wyświetlania
Zastąp przez {code} ({sample})
Najpierw {code}: {sample}
Dokładność
2 miejsca po przecinku ({sample})
Zaokrąglone ({sample})
Przypinanie dymka
Opóźnienie po najechaniu (sekundy)
Przypnij od razu skrótem
Ctrl + Q (domyślny)
Własny skrót klawiszowy
Skrót
Kliknij tutaj i naciśnij swój skrót
Użyj Ctrl, Alt lub Shift z klawiszem. Najedź na cenę, aby go użyć.
Najedź na cenę i naciśnij ten skrót, aby ją przypiąć.
Naciśnij skrót, aby go zapisać. Do tego czasu działa Ctrl + Q.
Użyj Ctrl, Alt lub Shift z klawiszem. Skróty zarezerwowane przez przeglądarkę mogą nie działać.
Zapisano. Najedź na cenę i naciśnij ten skrót, aby ją przypiąć.
Funkcje
Wykrywaj walutę strony
Pokazuj przeliczenie po najechaniu
Szybki test przelicznika
Odwróć kierunek przeliczania
Cena w {code} (np. 100)
Zostaw puste dla dzisiejszego kursu
Daty w pamięci: {count}
Wyczyść pamięć
Kurs niedostępny
Odśwież, aby ponowić pobieranie kursu {pair}
Aktualizowanie...
Wartość z pamięci
Brak pasujących walut
Podaj prawidłową cenę w {code}.
Wyszukiwanie kursu...
Nie udało się pobrać kursu z tej daty.
Na żywo ({date})
Kurs z {date}
Wykryto kilka walut
Z której waluty Viburency ma przeliczać?
Zamknij
Przeliczenie {from} → {to}
Cena oryginalna:
Równowartość w {code}:
Data kursu:
Kurs wymiany:
Dzisiaj (kurs na żywo)
Przeciągnij, aby przesunąć
Zamknij przypięte przeliczenie
Złoto (uncja trojańska)
Srebro (uncja trojańska)
Złoto (gram)
Srebro (gram)
Przypięte przeliczenie z {from} na {to}
Szukaj języka...
Brak pasujących języków
`,
tr: `
Açık / koyu tema
Canlı döviz kuru
Döviz kurunu yenile
Yükleniyor...
En güncel ECB kurları alınıyor...
Ayarları göster
Ayarları gizle
Uzantıyı yeniden yükle
Dil
Kaynak para birimi
Hedef para birimi
{code} birimine dönüştür
Para birimi ara (örn. {examples})...
Kaynak ve hedefi değiştir
Görünüm biçimi
{code} ile değiştir ({sample})
Önce {code}: {sample}
Ondalık hassasiyeti
2 ondalık ({sample})
Yuvarlanmış ({sample})
İpucu sabitleme
Üzerine gelme süresi (saniye)
Hemen sabitleme tuşu
Ctrl + Q (varsayılan)
Özel klavye kısayolu
Kısayol
Buraya tıklayıp kısayolunuza basın
Bir tuşla birlikte Ctrl, Alt veya Shift kullanın. Kullanmak için bir fiyatın üzerine gelin.
Bir fiyatın üzerine gelip bu kısayola basarak sabitleyin.
Kaydetmek için bir kısayola basın. O zamana kadar Ctrl + Q etkin kalır.
Bir tuşla birlikte Ctrl, Alt veya Shift kullanın. Tarayıcıya ayrılmış kısayollar çalışmayabilir.
Kaydedildi. Bir fiyatın üzerine gelip bu kısayola basarak sabitleyin.
Özellikler
Sayfanın para birimini otomatik algıla
Üzerine gelince dönüşümü göster
Hızlı dönüştürme testi
Dönüştürme yönünü değiştir
{code} cinsinden fiyat (örn. 100)
Bugünün kuru için boş bırakın
Önbellekteki tarih sayısı: {count}
Önbelleği temizle
Kur alınamadı
{pair} kurunu yeniden denemek için yenileyin
Güncelleniyor...
Önbellek değeri
Eşleşen para birimi yok
Lütfen {code} cinsinden geçerli bir fiyat girin.
Döviz kuru aranıyor...
Bu tarihin kuru alınamadı.
Canlı ({date})
{date} tarihli kur
Birden fazla para birimi bulundu
Viburency hangi para biriminden dönüştürsün?
Kapat
{from} → {to} Dönüşümü
Orijinal fiyat:
{code} karşılığı:
Kur tarihi:
Döviz kuru:
Bugün (canlı kur)
Taşımak için sürükleyin
Sabitlenen dönüşümü kapat
Altın (troy ons)
Gümüş (troy ons)
Altın (gram)
Gümüş (gram)
Sabitlenen {from} → {to} dönüşümü
Dil ara...
Eşleşen dil yok
`,
fa: `
پوسته روشن / تیره
نرخ ارز زنده
تازه‌سازی نرخ ارز
در حال بارگذاری...
در حال دریافت تازه‌ترین نرخ‌های بانک مرکزی اروپا...
نمایش تنظیمات
پنهان کردن تنظیمات
بارگذاری دوباره افزونه
زبان
تبدیل از
تبدیل به
تبدیل به {code}
جستجوی ارز (مثلاً {examples})...
جابه‌جایی ارز مبدأ و مقصد
شیوه نمایش
جایگزینی با {code} ({sample})
ابتدا {code}: {sample}
دقت اعشار
۲ رقم اعشار ({sample})
گرد شده ({sample})
سنجاق کردن راهنما
تأخیر نگه داشتن نشانگر (ثانیه)
سنجاق فوری با
Ctrl + Q (پیش‌فرض)
میان‌بر دلخواه صفحه‌کلید
میان‌بر
اینجا کلیک کنید و میان‌بر خود را بزنید
یک کلید را همراه Ctrl، Alt یا Shift به کار ببرید. برای استفاده، نشانگر را روی قیمت ببرید.
نشانگر را روی قیمت ببرید و این میان‌بر را بزنید تا سنجاق شود.
برای ذخیره، یک میان‌بر بزنید. تا آن زمان Ctrl + Q فعال است.
یک کلید را همراه Ctrl، Alt یا Shift به کار ببرید. میان‌برهای رزرو شده مرورگر ممکن است کار نکنند.
ذخیره شد. نشانگر را روی قیمت ببرید و این میان‌بر را بزنید تا سنجاق شود.
قابلیت‌ها
تشخیص خودکار ارز صفحه
نمایش تبدیل هنگام قرار گرفتن نشانگر
آزمایش تبدیل سریع
برعکس کردن جهت تبدیل
قیمت به {code} (مثلاً 100)
برای نرخ امروز خالی بگذارید
تاریخ‌های ذخیره شده: {count}
پاک کردن حافظه
نرخ در دسترس نیست
برای دریافت دوباره نرخ {pair} تازه‌سازی کنید
در حال به‌روزرسانی...
مقدار ذخیره شده
ارزی پیدا نشد
لطفاً قیمت معتبری به {code} وارد کنید.
در حال یافتن نرخ ارز...
دریافت نرخ این تاریخ ممکن نشد.
زنده ({date})
نرخ در {date}
چند ارز پیدا شد
Viburency از کدام ارز تبدیل کند؟
بستن
تبدیل {from} → {to}
قیمت اصلی:
معادل به {code}:
تاریخ نرخ:
نرخ ارز:
امروز (نرخ زنده)
برای جابه‌جایی بکشید
بستن تبدیل سنجاق شده
طلا (اونس تروا)
نقره (اونس تروا)
طلا (گرم)
نقره (گرم)
تبدیل سنجاق شده از {from} به {to}
جستجوی زبان...
زبانی پیدا نشد
`
});
