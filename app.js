const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const config = window.diabetesSupabaseConfig;
const clientLibrary = window.supabase;

const authGate = $('#authGate');
const appShell = $('#appShell');
const mobileNav = $('#mobileNav');
const authForm = $('#authForm');
const authError = $('#authError');
const authHint = $('#authHint');
const entryDialog = $('#entryDialog');
const profileDialog = $('#profileDialog');
const reportDialog = $('#reportDialog');
const passwordResetRequestDialog = $('#passwordResetRequestDialog');
const passwordUpdateDialog = $('#passwordUpdateDialog');
const monthTitle = $('#monthTitle');
const calendarGrid = $('#calendarGrid');
const selectedDateTitle = $('#selectedDateTitle');
const entryList = $('#entryList');
const daySummary = $('#daySummary');

const languageNames = { hu: 'hu-HU', sk: 'sk-SK', en: 'en-GB' };
const translations = {
  hu: {},
  sk: {
    'Diabétesz napló': 'Diabetický denník', 'PRIVÁT EGÉSZSÉGNAPLÓ': 'SÚKROMNÝ ZDRAVOTNÝ DENNÍK',
    'Jelentkezz be': 'Prihláste sa', 'Fiók létrehozása': 'Vytvoriť účet',
    'A naplód megtekintéséhez lépj be a saját fiókodba. Az adatok fiókonként külön vannak elmentve.': 'Ak chcete zobraziť denník, prihláste sa do svojho účtu. Údaje sú uložené oddelene pre každý účet.',
    'E-mail cím': 'E-mailová adresa', 'Jelszó': 'Heslo', 'Legalább 8 karakter': 'Aspoň 8 znakov',
    'Belépés': 'Prihlásiť sa', 'Regisztráció': 'Registrácia', 'Nincs még fiókod? Regisztráció': 'Ešte nemáte účet? Registrácia',
    'Van már fiókod? Belépés': 'Už máte účet? Prihlásiť sa',
    'Egészségügyi adatokat csak saját fiókodba írj. A napló nem helyettesíti az orvosi tanácsot.': 'Zdravotné údaje zadávajte iba do svojho účtu. Denník nenahrádza radu lekára.',
    'Fő navigáció': 'Hlavná navigácia', 'Naponta főoldal': 'Domov', 'NAPLÓ': 'DENNÍK', 'Naptár': 'Kalendár', 'Mai nap': 'Dnes', 'Napom': 'Dnes', 'Összegzés': 'Súhrn',
    'A te adataid': 'Vaše údaje', 'A saját fiókodhoz mentve': 'Uložené vo vašom účte', 'Profil beállítása': 'Nastavenie profilu', 'Egészségügyi adatok': 'Zdravotné údaje',
    'Nyelv': 'Jazyk', 'Kilépés': 'Odhlásiť sa', 'A TE EGÉSZSÉGNAPLÓD': 'VÁŠ ZDRAVOTNÝ DENNÍK',
    'Kövesd a méréseidet, a saját ritmusodban.': 'Sledujte svoje merania vlastným tempom.', 'PDF-jelentés': 'PDF správa', 'Új bejegyzés': 'Nový záznam',
    'Előző hónap': 'Predchádzajúci mesiac', 'Következő hónap': 'Nasledujúci mesiac', 'Ma': 'Dnes', 'Havi naptár': 'Mesačný kalendár',
    'Vércukormérés': 'Meranie glukózy', 'Inzulin': 'Inzulín', 'KIVÁLASZTOTT NAP': 'VYBRANÝ DEŇ', 'MAI NAP': 'DNES',
    'Bejegyzés hozzáadása': 'Pridať záznam', 'Mobil navigáció': 'Mobilná navigácia', 'NAPLÓBEJEGYZÉS': 'ZÁZNAM DO DENNÍKA',
    'Dátum és idő': 'Dátum a čas', 'Időpont gyorsválasztás': 'Rýchly výber času', 'Aktuális idő': 'Aktuálny čas',
    'Reggeli · 06:00': 'Raňajky · 06:00', 'Ebéd · 12:00': 'Obed · 12:00', 'Vacsora · 18:00': 'Večera · 18:00', 'Éjjeli · 21:00': 'Nočný · 21:00',
    'Vércukor': 'Glukóza v krvi', 'Érték': 'Hodnota', 'Mértékegység': 'Jednotka', 'Napszak': 'Časť dňa', 'Nappali': 'Denný',
    'Mennyiség (egység)': 'Množstvo (jednotky)', 'Megjegyzés': 'Poznámka', '(nem kötelező)': '(nepovinné)', 'Étkezés, közérzet…': 'Jedlo, ako sa cítite…',
    'Mégse': 'Zrušiť', 'Mentés': 'Uložiť', 'ÖSSZESÍTŐ': 'SÚHRN', 'Válaszd ki az időszakot. A jelentés minden napot, a méréseket, a napi átlagot és a heti átlagot tartalmazza.': 'Vyberte obdobie. Správa obsahuje každý deň, merania, denný a týždenný priemer.',
    'Kezdő dátum': 'Začiatočný dátum', 'Záró dátum': 'Koncový dátum', 'Jelentés készítése': 'Vytvoriť správu',
    'A naplózóeszköz nem helyettesíti az orvosi tanácsot.': 'Denník nenahrádza lekársku radu.', 'Vércukor-összegzés': 'Súhrn glukózy v krvi',
    'A rögzített mérések számtani átlaga. A különböző mértékegységeket külön mutatjuk.': 'Aritmetický priemer zaznamenaných meraní. Rôzne jednotky zobrazujeme samostatne.',
    'UTOLSÓ LEZÁRT HÉT': 'POSLEDNÝ UKONČENÝ TÝŽDEŇ', 'ELMÚLT 7 NAP': 'POSLEDNÝCH 7 DNÍ', 'UTOLSÓ LEZÁRT HÓNAP': 'POSLEDNÝ UKONČENÝ MESIAC',
    'Személyes beállítások': 'Osobné nastavenia', 'Egészségügyi profil': 'Zdravotný profil', 'Az adatok segítenek személyessé tenni a naplódat, és a saját fiókodba kerülnek.': 'Údaje prispôsobia denník a ukladajú sa do vášho účtu.',
    'Neved': 'Meno', 'Hogy szólíthatunk?': 'Ako vás môžeme oslovovať?', 'Életkor': 'Vek', 'Testmagasság': 'Výška', 'Testsúly': 'Hmotnosť', 'Diabétesz típusa': 'Typ cukrovky',
    'Válassz…': 'Vyberte…', '1-es típus': '1. typu', '2-es típus': '2. typu', 'Terhességi diabétesz': 'Tehotenská cukrovka', 'Egyéb': 'Iné', 'Nem szeretném megadni': 'Nechcem uviesť',
    'Inzulinok és napi alkalmak': 'Inzulín a denné dávky', 'Nappali inzulin': 'Denný inzulín', 'Éjjeli inzulin': 'Nočný inzulín', 'Inzulin neve': 'Názov inzulínu', 'Alkalom / nap': 'Dávok / deň',
    'A profil egészségügyi adatait a bejelentkezett fiókod védi. Ne használd sürgősségi vagy kezelési döntésekhez.': 'Zdravotné údaje profilu chráni prihlásený účet. Nepoužívajte ich pri naliehavých ani liečebných rozhodnutiach.',
    'Profil mentése': 'Uložiť profil', 'Még nincs bejegyzés': 'Zatiaľ bez záznamov', 'A napi méréseidet és inzulinodat': 'Vaše denné merania a inzulín', 'itt találod majd.': 'nájdete tu.',
    'mérés': 'meraní', 'bejegyzés': 'záznamov', 'Törlöd ezt a bejegyzést?': 'Chcete odstrániť tento záznam?', 'Bejegyzés törlése': 'Odstrániť záznam', 'Éjjeli': 'Nočný', 'Hét:': 'Týždeň:', 'Heti átlag:': 'Týždenný priemer:', 'Nap': 'Deň', 'Mért vércukor': 'Nameraná glukóza', 'Napi átlag': 'Denný priemer',
    'Adj meg legalább egy adatot vagy megjegyzést.': 'Zadajte aspoň jeden údaj alebo poznámku.', 'Nem sikerült menteni:': 'Nepodarilo sa uložiť:', 'Nem sikerült kilépni:': 'Nepodarilo sa odhlásiť:',
    'Ellenőrizd a kezdő és záró dátumot.': 'Skontrolujte začiatočný a koncový dátum.', 'A böngésző letiltotta a jelentés ablakát. Engedélyezd az előugró ablakokat, majd próbáld újra.': 'Prehliadač zablokoval okno správy. Povoľte kontextové okná a skúste znova.',
    'Nincs adat': 'Bez údajov', 'mérésből': 'meraní', 'Nincs mérés': 'Bez merania', 'Betöltöm a saját naplódat…': 'Načítavam váš denník…',
    'Nem sikerült betölteni a naplót. Ellenőrizd a Supabase Data API és az adatbázis-hozzáférés beállításait.': 'Denník sa nepodarilo načítať. Skontrolujte Data API a prístup k databáze v Supabase.', 'Ismeretlen hiba': 'Neznáma chyba',
    'Elindítottuk a regisztrációt. Nyisd meg a megerősítő levelet, és kattints a benne lévő hivatkozásra.': 'Registrácia sa začala. Otvorte potvrdzovací e-mail a kliknite na odkaz.', 'Nem sikerült csatlakozni. Próbáld újra.': 'Pripojenie sa nepodarilo. Skúste znova.', 'Nem sikerült ellenőrizni a bejelentkezést:': 'Prihlásenie sa nepodarilo overiť:', 'Regisztráció…': 'Registrácia…', 'Belépés…': 'Prihlasovanie…',
    'Profil beállítása': 'Nastavenie profilu', 'Év': 'rok', 'cm': 'cm', 'kg': 'kg',
    'Elfelejtetted a jelszavad?': 'Zabudli ste heslo?', 'JELSZÓ-HELYREÁLLÍTÁS': 'OBNOVA HESLA', 'E-mail küldése': 'Odoslať e-mail',
    'Add meg a fiókodhoz tartozó e-mail-címet. Küldünk egy hivatkozást a jelszó visszaállításához.': 'Zadajte e-mailovú adresu k účtu. Pošleme vám odkaz na obnovenie hesla.',
    'Helyreállító e-mail küldése': 'Odoslať e-mail na obnovenie', 'Új jelszó beállítása': 'Nastaviť nové heslo',
    'Válassz legalább 8 karakterből álló új jelszót.': 'Zvoľte si nové heslo s aspoň 8 znakmi.', 'Új jelszó': 'Nové heslo',
    'Új jelszó még egyszer': 'Nové heslo ešte raz', 'Írd be újra a jelszót': 'Zadajte heslo znova', 'Jelszó mentése': 'Uložiť heslo',
    'Ha a címhez tartozik fiók, elküldtük a helyreállító levelet. Nézd meg az e-mailjeidet.': 'Ak je k tejto adrese účet, poslali sme e-mail na obnovenie hesla. Skontrolujte si poštu.',
    'A kérés elkészült. Ha az e-mail-címhez tartozik fiók, hamarosan megérkezik a levél. Nézd meg a spam mappát is.': 'Požiadavka je spracovaná. Ak je k tejto adrese účet, e-mail čoskoro príde. Skontrolujte aj priečinok so spamom.',
    'A Supabase jelenlegi levelezője elérte az óránkénti korlátot. Várj egy órát, vagy állítsunk be saját SMTP-levelezőt.': 'Aktuálna pošta Supabase dosiahla hodinový limit. Počkajte hodinu alebo nastavte vlastný SMTP server.',
    'A Supabase alapértelmezett levelezője csak a projekt csapattagjainak címére küld. Saját SMTP-levelezőt kell beállítani.': 'Predvolená pošta Supabase posiela iba na adresy členov tímu projektu. Nastavte vlastný SMTP server.',
    'A helyreállító hivatkozás lejárt vagy már felhasználták. Kérj egy új jelszó-visszaállító e-mailt.': 'Odkaz na obnovenie hesla vypršal alebo už bol použitý. Vyžiadajte si nový e-mail.',
    'Nem sikerült ellenőrizni a helyreállító hivatkozást. Kérj egy új jelszó-visszaállító e-mailt.': 'Odkaz na obnovenie hesla sa nepodarilo overiť. Vyžiadajte si nový e-mail.',
    'Sikerült megváltoztatni a jelszót, megnyitottuk a profilodat.': 'Heslo sa zmenilo a otvorili sme váš profil.',
    'Az adatok segítenek személyessé tenni a naplódat, és a saját fiókodba kerülnek.': 'Tieto údaje prispôsobia denník a ukladajú sa do vášho účtu.',
    'A jelszó megváltozott, de a munkamenet lejárt. Jelentkezz be az új jelszóval.': 'Heslo sa zmenilo, ale relácia vypršala. Prihláste sa s novým heslom.',
    'A két jelszó nem egyezik.': 'Heslá sa nezhodujú.', 'Sikerült megváltoztatni a jelszót. Most már bejelentkezhetsz az új jelszóval.': 'Heslo sa zmenilo. Teraz sa môžete prihlásiť s novým heslom.',
    'Nem sikerült elküldeni a helyreállító e-mailt:': 'E-mail na obnovenie sa nepodarilo odoslať:', 'Nem sikerült megváltoztatni a jelszót:': 'Heslo sa nepodarilo zmeniť:'
  },
  en: {
    'Diabétesz napló': 'Diabetes Journal', 'PRIVÁT EGÉSZSÉGNAPLÓ': 'PRIVATE HEALTH JOURNAL',
    'Jelentkezz be': 'Sign in', 'Fiók létrehozása': 'Create account',
    'A naplód megtekintéséhez lépj be a saját fiókodba. Az adatok fiókonként külön vannak elmentve.': 'Sign in to view your journal. Data is stored separately for each account.',
    'E-mail cím': 'Email address', 'Jelszó': 'Password', 'Legalább 8 karakter': 'At least 8 characters',
    'Belépés': 'Sign in', 'Regisztráció': 'Sign up', 'Nincs még fiókod? Regisztráció': 'No account yet? Sign up',
    'Van már fiókod? Belépés': 'Already have an account? Sign in',
    'Egészségügyi adatokat csak saját fiókodba írj. A napló nem helyettesíti az orvosi tanácsot.': 'Enter health information only in your own account. This journal does not replace medical advice.',
    'Fő navigáció': 'Main navigation', 'Naponta főoldal': 'Home', 'NAPLÓ': 'JOURNAL', 'Naptár': 'Calendar', 'Mai nap': 'Today', 'Napom': 'Today', 'Összegzés': 'Summary',
    'A te adataid': 'Your data', 'A saját fiókodhoz mentve': 'Saved to your account', 'Profil beállítása': 'Profile settings', 'Egészségügyi adatok': 'Health information',
    'Nyelv': 'Language', 'Kilépés': 'Sign out', 'A TE EGÉSZSÉGNAPLÓD': 'YOUR HEALTH JOURNAL',
    'Kövesd a méréseidet, a saját ritmusodban.': 'Track your readings at your own pace.', 'PDF-jelentés': 'PDF report', 'Új bejegyzés': 'New entry',
    'Előző hónap': 'Previous month', 'Következő hónap': 'Next month', 'Ma': 'Today', 'Havi naptár': 'Monthly calendar',
    'Vércukormérés': 'Glucose reading', 'Inzulin': 'Insulin', 'KIVÁLASZTOTT NAP': 'SELECTED DAY', 'MAI NAP': 'TODAY',
    'Bejegyzés hozzáadása': 'Add entry', 'Mobil navigáció': 'Mobile navigation', 'NAPLÓBEJEGYZÉS': 'JOURNAL ENTRY',
    'Dátum és idő': 'Date and time', 'Időpont gyorsválasztás': 'Quick time selection', 'Aktuális idő': 'Current time',
    'Reggeli · 06:00': 'Breakfast · 06:00', 'Ebéd · 12:00': 'Lunch · 12:00', 'Vacsora · 18:00': 'Dinner · 18:00', 'Éjjeli · 21:00': 'Night · 21:00',
    'Vércukor': 'Blood glucose', 'Érték': 'Value', 'Mértékegység': 'Unit', 'Napszak': 'Time of day', 'Nappali': 'Daytime',
    'Mennyiség (egység)': 'Amount (units)', 'Megjegyzés': 'Note', '(nem kötelező)': '(optional)', 'Étkezés, közérzet…': 'Meal, how you feel…',
    'Mégse': 'Cancel', 'Mentés': 'Save', 'ÖSSZESÍTŐ': 'SUMMARY', 'Válaszd ki az időszakot. A jelentés minden napot, a méréseket, a napi átlagot és a heti átlagot tartalmazza.': 'Choose a period. The report includes every day, readings, and daily and weekly averages.',
    'Kezdő dátum': 'Start date', 'Záró dátum': 'End date', 'Jelentés készítése': 'Create report',
    'A naplózóeszköz nem helyettesíti az orvosi tanácsot.': 'This journal does not replace medical advice.', 'Vércukor-összegzés': 'Blood glucose summary',
    'A rögzített mérések számtani átlaga. A különböző mértékegységeket külön mutatjuk.': 'Arithmetic average of saved readings. Different units are shown separately.',
    'UTOLSÓ LEZÁRT HÉT': 'LAST COMPLETED WEEK', 'ELMÚLT 7 NAP': 'LAST 7 DAYS', 'UTOLSÓ LEZÁRT HÓNAP': 'LAST COMPLETED MONTH',
    'Személyes beállítások': 'PERSONAL SETTINGS', 'Egészségügyi profil': 'Health profile', 'Az adatok segítenek személyessé tenni a naplódat, és a saját fiókodba kerülnek.': 'These details personalize your journal and are saved to your account.',
    'Neved': 'Name', 'Hogy szólíthatunk?': 'What should we call you?', 'Életkor': 'Age', 'Testmagasság': 'Height', 'Testsúly': 'Weight', 'Diabétesz típusa': 'Diabetes type',
    'Válassz…': 'Choose…', '1-es típus': 'Type 1', '2-es típus': 'Type 2', 'Terhességi diabétesz': 'Gestational diabetes', 'Egyéb': 'Other', 'Nem szeretném megadni': 'Prefer not to say',
    'Inzulinok és napi alkalmak': 'Insulin and daily doses', 'Nappali inzulin': 'Daytime insulin', 'Éjjeli inzulin': 'Night insulin', 'Inzulin neve': 'Insulin name', 'Alkalom / nap': 'Doses / day',
    'A profil egészségügyi adatait a bejelentkezett fiókod védi. Ne használd sürgősségi vagy kezelési döntésekhez.': 'Your signed-in account protects your profile data. Do not use this for emergency or treatment decisions.',
    'Profil mentése': 'Save profile', 'Még nincs bejegyzés': 'No entries yet', 'A napi méréseidet és inzulinodat': 'Your daily readings and insulin', 'itt találod majd.': 'will appear here.',
    'mérés': 'readings', 'bejegyzés': 'entries', 'Törlöd ezt a bejegyzést?': 'Delete this entry?', 'Bejegyzés törlése': 'Delete entry', 'Éjjeli': 'Nighttime', 'Hét:': 'Week:', 'Heti átlag:': 'Weekly average:', 'Nap': 'Day', 'Mért vércukor': 'Blood glucose', 'Napi átlag': 'Daily average',
    'Adj meg legalább egy adatot vagy megjegyzést.': 'Enter at least one value or a note.', 'Nem sikerült menteni:': 'Could not save:', 'Nem sikerült kilépni:': 'Could not sign out:',
    'Ellenőrizd a kezdő és záró dátumot.': 'Check the start and end dates.', 'A böngésző letiltotta a jelentés ablakát. Engedélyezd az előugró ablakokat, majd próbáld újra.': 'The browser blocked the report window. Allow pop-ups and try again.',
    'Nincs adat': 'No data', 'mérésből': 'readings', 'Nincs mérés': 'No readings', 'Év': 'years', 'cm': 'cm', 'kg': 'kg',
    'Betöltöm a saját naplódat…': 'Loading your journal…', 'Nem sikerült betölteni a naplót. Ellenőrizd a Supabase Data API és az adatbázis-hozzáférés beállításait.': 'Could not load the journal. Check the Supabase Data API and database access settings.', 'Ismeretlen hiba': 'Unknown error',
    'Elindítottuk a regisztrációt. Nyisd meg a megerősítő levelet, és kattints a benne lévő hivatkozásra.': 'Registration started. Open the confirmation email and follow its link.', 'Nem sikerült csatlakozni. Próbáld újra.': 'Could not connect. Please try again.', 'Nem sikerült ellenőrizni a bejelentkezést:': 'Could not verify sign-in:', 'Regisztráció…': 'Signing up…', 'Belépés…': 'Signing in…',
    'Elfelejtetted a jelszavad?': 'Forgot your password?', 'JELSZÓ-HELYREÁLLÍTÁS': 'PASSWORD RECOVERY', 'E-mail küldése': 'Send email',
    'Add meg a fiókodhoz tartozó e-mail-címet. Küldünk egy hivatkozást a jelszó visszaállításához.': 'Enter the email address for your account. We will send you a link to reset your password.',
    'Helyreállító e-mail küldése': 'Send recovery email', 'Új jelszó beállítása': 'Set a new password',
    'Válassz legalább 8 karakterből álló új jelszót.': 'Choose a new password with at least 8 characters.', 'Új jelszó': 'New password',
    'Új jelszó még egyszer': 'New password again', 'Írd be újra a jelszót': 'Re-enter your password', 'Jelszó mentése': 'Save password',
    'Ha a címhez tartozik fiók, elküldtük a helyreállító levelet. Nézd meg az e-mailjeidet.': 'If an account exists for this address, we sent a recovery email. Check your inbox.',
    'A kérés elkészült. Ha az e-mail-címhez tartozik fiók, hamarosan megérkezik a levél. Nézd meg a spam mappát is.': 'Request processed. If an account exists for this address, the email should arrive shortly. Also check your spam folder.',
    'A Supabase jelenlegi levelezője elérte az óránkénti korlátot. Várj egy órát, vagy állítsunk be saját SMTP-levelezőt.': 'Supabase email has reached its hourly limit. Wait an hour or configure a custom SMTP provider.',
    'A Supabase alapértelmezett levelezője csak a projekt csapattagjainak címére küld. Saját SMTP-levelezőt kell beállítani.': 'Supabase default email only sends to project team addresses. Configure a custom SMTP provider.',
    'A helyreállító hivatkozás lejárt vagy már felhasználták. Kérj egy új jelszó-visszaállító e-mailt.': 'This recovery link has expired or was already used. Request a new password reset email.',
    'Nem sikerült ellenőrizni a helyreállító hivatkozást. Kérj egy új jelszó-visszaállító e-mailt.': 'Could not verify this recovery link. Request a new password reset email.',
    'Sikerült megváltoztatni a jelszót, megnyitottuk a profilodat.': 'Your password has been changed and your profile is open.',
    'Az adatok segítenek személyessé tenni a naplódat, és a saját fiókodba kerülnek.': 'These details personalize your journal and are saved to your account.',
    'A jelszó megváltozott, de a munkamenet lejárt. Jelentkezz be az új jelszóval.': 'Your password changed, but the session expired. Sign in with your new password.',
    'A két jelszó nem egyezik.': 'The passwords do not match.', 'Sikerült megváltoztatni a jelszót. Most már bejelentkezhetsz az új jelszóval.': 'Your password has been changed. You can now sign in with the new password.',
    'Nem sikerült elküldeni a helyreállító e-mailt:': 'Could not send the recovery email:', 'Nem sikerült megváltoztatni a jelszót:': 'Could not change the password:'
  }
};
let language = localStorage.getItem('diabetes-journal-language') || 'hu';
let activeView = 'calendar';
const recoveryQuery = new URLSearchParams(location.search);
const recoveryHash = new URLSearchParams(location.hash.replace(/^#/, ''));
const resetRequestTime = Number(localStorage.getItem('diabetes-password-reset-requested-at') || 0);
const recentResetRequest = resetRequestTime > 0 && Date.now() - resetRequestTime < 15 * 60 * 1000;
const hasRecoveryMarker = recoveryQuery.get('flow') === 'reset-password' || recoveryQuery.get('type') === 'recovery' || recoveryHash.get('type') === 'recovery' || (recoveryQuery.has('code') && recentResetRequest);
const hasAuthRedirectError = Boolean(recoveryQuery.get('error') || recoveryQuery.get('error_code') || recoveryHash.get('error') || recoveryHash.get('error_code'));
let recoveryPending = hasRecoveryMarker;
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

function t(text) { return translations[language]?.[text] || text; }
function locale() { return languageNames[language] || languageNames.hu; }
function translateStaticText() {
  document.documentElement.lang = language;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (!originalTextNodes.has(node)) originalTextNodes.set(node, node.nodeValue);
    const original = originalTextNodes.get(node);
    const trimmed = original.trim();
    if (trimmed) node.nodeValue = original.replace(trimmed, translations[language]?.[trimmed] || trimmed);
  }
  $$('[placeholder], [aria-label]').forEach((element) => {
    if (!originalAttributes.has(element)) originalAttributes.set(element, {});
    const originals = originalAttributes.get(element);
    for (const attribute of ['placeholder', 'aria-label']) {
      if (!element.hasAttribute(attribute)) continue;
      if (!(attribute in originals)) originals[attribute] = element.getAttribute(attribute);
      element.setAttribute(attribute, translations[language]?.[originals[attribute]] || originals[attribute]);
    }
  });
}
function applyLanguage(nextLanguage) {
  language = translations[nextLanguage] ? nextLanguage : 'hu';
  localStorage.setItem('diabetes-journal-language', language);
  $('#languageSelect').value = language;
  translateStaticText();
  document.title = t('Diabétesz napló');
  $('#headingTitle').textContent = t(activeView === 'summary' ? 'Összegzés' : activeView === 'day' ? 'Mai nap' : 'Naptár');
  $('#sideName').textContent = profile.name || t('Profil beállítása');
  render();
}

let entries = [];
let profile = {};
let currentUser = null;
let signupMode = false;
let activeUserId = null;
let loadCounter = 0;
let selected = new Date();
let viewMonth = new Date(selected.getFullYear(), selected.getMonth(), 1);
selected.setHours(0, 0, 0, 0);

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function fromKey(key) {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function sameDate(a, b) { return dateKey(a) === dateKey(b); }

function formatLong(date) {
  return new Intl.DateTimeFormat(locale(), { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(date);
}

function formatMonth(date) {
  return new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric' }).format(date);
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function localDateTime(isoValue) {
  const date = new Date(isoValue);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

function numericOrNull(value) {
  if (value === '' || value == null) return null;
  const number = Number(String(value).replace(',', '.'));
  return Number.isFinite(number) ? number : null;
}

function showAuthMessage(message = '', isError = false) {
  authError.textContent = isError ? message : '';
  authHint.textContent = isError ? '' : message;
}

function setSignupMode(enabled) {
  signupMode = enabled;
  $('#authTitle').textContent = t(enabled ? 'Fiók létrehozása' : 'Jelentkezz be');
  $('#authSubmit').textContent = t(enabled ? 'Regisztráció' : 'Belépés');
  $('#authModeToggle').textContent = t(enabled ? 'Van már fiókod? Belépés' : 'Nincs még fiókod? Regisztráció');
  $('#forgotPasswordButton').hidden = enabled;
  authForm.elements.password.autocomplete = enabled ? 'new-password' : 'current-password';
  showAuthMessage('');
}

function mapEntry(row) {
  return {
    id: row.id,
    dateTime: localDateTime(row.date_time),
    glucose: row.glucose == null ? '' : String(row.glucose),
    unit: row.glucose_unit || 'mmol/L',
    insulinType: row.insulin_type || 'day',
    insulinUnits: row.insulin_units == null ? '' : String(row.insulin_units),
    note: row.note || ''
  };
}

function mapProfile(row) {
  if (!row) return {};
  return {
    name: row.name || '',
    age: row.age == null ? '' : String(row.age),
    height: row.height_cm == null ? '' : String(row.height_cm),
    weight: row.weight_kg == null ? '' : String(row.weight_kg),
    diabetesType: row.diabetes_type || '',
    dayInsulinName: row.day_insulin_name || '',
    dayInsulinTimes: row.day_insulin_times == null ? '' : String(row.day_insulin_times),
    nightInsulinName: row.night_insulin_name || '',
    nightInsulinTimes: row.night_insulin_times == null ? '' : String(row.night_insulin_times)
  };
}

async function loadAccount(user) {
  const thisLoad = ++loadCounter;
  const [profileResult, entriesResult] = await Promise.all([
    window.diabetesSupabase.from('diabetes_profiles').select('*').eq('user_id', user.id).maybeSingle(),
    window.diabetesSupabase.from('diabetes_entries').select('*').eq('user_id', user.id).order('date_time', { ascending: true })
  ]);
  if (profileResult.error) throw profileResult.error;
  if (entriesResult.error) throw entriesResult.error;
  if (thisLoad !== loadCounter) return;

  currentUser = user;
  profile = mapProfile(profileResult.data);
  entries = (entriesResult.data || []).map(mapEntry);
  activeUserId = user.id;
  $('#authEmail').textContent = user.email || '';
  authGate.hidden = true;
  appShell.hidden = false;
  mobileNav.hidden = false;
  render();
}

function showSignedOut() {
  loadCounter += 1;
  currentUser = null;
  activeUserId = null;
  entries = [];
  profile = {};
  appShell.hidden = true;
  mobileNav.hidden = true;
  authGate.hidden = false;
  $('#authEmail').textContent = '';
}

async function handleAuthSession(session) {
  if (recoveryPending) return;
  if (!session?.user) {
    showSignedOut();
    return;
  }
  if (activeUserId === session.user.id && !appShell.hidden) return;
  authGate.hidden = false;
  showAuthMessage(t('Betöltöm a saját naplódat…'));
  try {
    await loadAccount(session.user);
    showAuthMessage('');
  } catch (error) {
    activeUserId = null;
    showAuthMessage(`${t('Nem sikerült betölteni a naplót. Ellenőrizd a Supabase Data API és az adatbázis-hozzáférés beállításait.')} (${error.message || t('Ismeretlen hiba')})`, true);
  }
}

function showPasswordUpdate() {
  recoveryPending = true;
  localStorage.removeItem('diabetes-password-reset-requested-at');
  authGate.hidden = false;
  appShell.hidden = true;
  mobileNav.hidden = true;
  passwordResetRequestDialog.close();
  if (!passwordUpdateDialog.open) {
    $('#passwordUpdateForm').reset();
    $('#passwordUpdateError').textContent = '';
  }
  if (hasRecoveryMarker || recoveryHash.get('type') === 'recovery') {
    window.history.replaceState({}, document.title, window.location.pathname);
  }
  if (!passwordUpdateDialog.open) passwordUpdateDialog.showModal();
}

function showRecoveryLinkError() {
  recoveryPending = false;
  localStorage.removeItem('diabetes-password-reset-requested-at');
  passwordUpdateDialog.close();
  authGate.hidden = false;
  const params = new URLSearchParams(`${location.search.slice(1)}&${location.hash.replace(/^#/, '')}`);
  const code = params.get('error_code') || params.get('error');
  const description = params.get('error_description') || '';
  if (code || description) {
    showAuthMessage(t('A helyreállító hivatkozás lejárt vagy már felhasználták. Kérj egy új jelszó-visszaállító e-mailt.'), true);
  } else {
    showAuthMessage(t('Nem sikerült ellenőrizni a helyreállító hivatkozást. Kérj egy új jelszó-visszaállító e-mailt.'), true);
  }
  window.history.replaceState({}, document.title, window.location.pathname);
}

function render() {
  renderCalendar();
  renderDay();
  renderSummary();
  $('#todayLabel').textContent = new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'long', day: 'numeric' }).format(new Date());
  $('#sideName').textContent = profile.name || t('Profil beállítása');
  $('#avatarInitial').textContent = profile.name ? profile.name.trim()[0].toUpperCase() : '–';
  $('#mainViews').hidden = activeView === 'summary';
  $('#summaryView').hidden = activeView !== 'summary';
  $('#headingTitle').textContent = t(activeView === 'summary' ? 'Összegzés' : activeView === 'day' ? 'Mai nap' : 'Naptár');
}

function renderCalendar() {
  monthTitle.textContent = formatMonth(viewMonth);
  calendarGrid.innerHTML = '';
  const weekdays = Array.from({ length: 7 }, (_, index) => {
    const day = new Date(2024, 0, 1 + index);
    return new Intl.DateTimeFormat(locale(), { weekday: 'short' }).format(day);
  });
  weekdays.forEach((dayName) => {
    const element = document.createElement('div');
    element.className = 'weekday';
    element.setAttribute('role', 'columnheader');
    element.textContent = dayName;
    calendarGrid.append(element);
  });
  const first = new Date(viewMonth.getFullYear(), viewMonth.getMonth(), 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(first);
  start.setDate(first.getDate() - offset);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let index = 0; index < 42; index += 1) {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    const key = dateKey(day);
    const dayEntries = entries.filter((entry) => entry.dateTime?.slice(0, 10) === key);
    const hasGlucose = dayEntries.some((entry) => entry.glucose !== '' && entry.glucose != null);
    const hasInsulin = dayEntries.some((entry) => entry.insulinUnits !== '' && entry.insulinUnits != null);
    const cell = document.createElement('button');
    cell.type = 'button';
    cell.className = `calendar-cell${day.getMonth() !== viewMonth.getMonth() ? ' outside' : ''}${sameDate(day, today) ? ' today' : ''}${sameDate(day, selected) ? ' selected' : ''}`;
    cell.setAttribute('role', 'gridcell');
    cell.setAttribute('aria-label', `${formatLong(day)}${dayEntries.length ? `, ${dayEntries.length} ${t('bejegyzés')}` : ''}`);
    cell.setAttribute('aria-pressed', sameDate(day, selected));
    const number = document.createElement('span');
    number.className = 'day-number';
    number.textContent = day.getDate();
    cell.append(number);
    if (hasGlucose || hasInsulin) {
      const markers = document.createElement('span');
      markers.className = 'cell-markers';
      if (hasGlucose) {
        const marker = document.createElement('i');
        marker.className = 'marker';
        markers.append(marker);
      }
      if (hasInsulin) {
        const marker = document.createElement('i');
        marker.className = 'marker insulin';
        markers.append(marker);
      }
      cell.append(markers);
    }
    cell.addEventListener('click', () => { selected = day; renderDay(); renderCalendar(); });
    calendarGrid.append(cell);
  }
}

function renderDay() {
  selectedDateTitle.textContent = formatLong(selected);
  $('#selectedEyebrow').textContent = t(sameDate(selected, new Date()) ? 'MAI NAP' : 'KIVÁLASZTOTT NAP');
  const key = dateKey(selected);
  const list = entries.filter((entry) => entry.dateTime?.slice(0, 10) === key).sort((a, b) => a.dateTime.localeCompare(b.dateTime));
  const glucose = list.filter((entry) => entry.glucose !== '' && entry.glucose != null);
  const insulin = list.filter((entry) => entry.insulinUnits !== '' && entry.insulinUnits != null);
  daySummary.innerHTML = `<span class="summary-chip"><i class="legend-dot"></i><strong>${glucose.length}</strong> ${t('mérés')}</span><span class="summary-chip"><i class="legend-dot insulin-dot"></i><strong>${insulin.length}</strong> ${t('Inzulin').toLowerCase()}</span>`;
  entryList.innerHTML = '';
  if (!list.length) {
    entryList.innerHTML = `<div class="empty-state"><span class="empty-icon">◷</span><strong>${t('Még nincs bejegyzés')}</strong><p>${t('A napi méréseidet és inzulinodat')}<br>${t('itt találod majd.')}</p></div>`;
    return;
  }
  for (const entry of list) {
    const card = document.createElement('article');
    card.className = 'entry-card';
    const time = new Intl.DateTimeFormat(locale(), { hour: '2-digit', minute: '2-digit' }).format(new Date(entry.dateTime));
    const values = [];
    if (entry.glucose !== '' && entry.glucose != null) values.push(`<span class="value-pill"><i class="legend-dot"></i>${escapeHtml(entry.glucose)} ${escapeHtml(entry.unit || 'mmol/L')}</span>`);
    if (entry.insulinUnits !== '' && entry.insulinUnits != null) {
      const period = entry.insulinType === 'night' ? t('Éjjeli') : entry.insulinType === 'day' ? t('Nappali') : '';
      values.push(`<span class="value-pill insulin"><i class="legend-dot insulin-dot"></i>${period ? `${period} ${t('Inzulin').toLowerCase()} · ` : `${t('Inzulin')} · `}${escapeHtml(entry.insulinUnits)} E</span>`);
    }
    card.innerHTML = `<button class="delete-entry" aria-label="${t('Bejegyzés törlése')}">×</button><div class="entry-time">${time}</div><div class="entry-values">${values.join('')}</div>${entry.note ? `<p class="entry-note">${escapeHtml(entry.note)}</p>` : ''}`;
    card.querySelector('.delete-entry').addEventListener('click', async () => {
      if (!confirm(t('Törlöd ezt a bejegyzést?'))) return;
      const { error } = await window.diabetesSupabase.from('diabetes_entries').delete().eq('id', entry.id);
      if (error) { alert(`Nem sikerült törölni: ${error.message}`); return; }
      entries = entries.filter((item) => item.id !== entry.id);
      render();
    });
    entryList.append(card);
  }
}

function renderSummary() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const currentWeekStart = mondayOf(today);
  const previousWeekEnd = new Date(currentWeekStart);
  previousWeekEnd.setDate(previousWeekEnd.getDate() - 1);
  const previousWeekStart = new Date(previousWeekEnd);
  previousWeekStart.setDate(previousWeekStart.getDate() - 6);
  const sevenDaysStart = new Date(today);
  sevenDaysStart.setDate(sevenDaysStart.getDate() - 6);
  const previousMonthEnd = new Date(today.getFullYear(), today.getMonth(), 0);
  previousMonthEnd.setHours(0, 0, 0, 0);
  const previousMonthStart = new Date(previousMonthEnd.getFullYear(), previousMonthEnd.getMonth(), 1);

  const periods = [
    { start: previousWeekStart, end: previousWeekEnd, range: '#weeklyRange', average: '#weeklyAverage', count: '#weeklyCount' },
    { start: sevenDaysStart, end: today, range: '#sevenDayRange', average: '#sevenDayAverage', count: '#sevenDayCount' },
    { start: previousMonthStart, end: previousMonthEnd, range: '#monthlyRange', average: '#monthlyAverage', count: '#monthlyCount' }
  ];
  for (const period of periods) {
    const readings = [];
    for (let day = new Date(period.start); day <= period.end; day.setDate(day.getDate() + 1)) readings.push(...measurementsFor(day));
    const dateFormat = new Intl.DateTimeFormat(locale(), { day: 'numeric', month: 'short', year: 'numeric' });
    $(period.range).textContent = `${dateFormat.format(period.start)} – ${dateFormat.format(period.end)}`;
    $(period.average).innerHTML = readings.length ? averageLabel(readings) : `<span class="no-average">${t('Nincs adat')}</span>`;
    $(period.count).textContent = `${readings.length.toLocaleString(locale())} ${t('mérésből')}`;
  }
}

function openEntry() {
  const form = $('#entryForm');
  form.reset();
  $('#entryError').textContent = '';
  const date = new Date(selected);
  const now = new Date();
  date.setHours(now.getHours(), now.getMinutes(), 0, 0);
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  form.elements.dateTime.value = local;
  form.elements.timePreset.value = 'current';
  form.elements.unit.value = 'mmol/L';
  form.elements.insulinType.value = 'day';
  entryDialog.showModal();
}

const entryTimePresets = {
  breakfast: '06:00',
  lunch: '12:00',
  dinner: '18:00',
  night: '21:00'
};

function applyEntryTimePreset(preset) {
  const dateTime = $('#entryForm').elements.dateTime;
  const datePart = dateTime.value?.split('T')[0] || dateKey(selected);
  const now = new Date();
  const time = preset === 'current'
    ? `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
    : entryTimePresets[preset];
  if (time) dateTime.value = `${datePart}T${time}`;
}

function openProfile() {
  const form = $('#profileForm');
  form.reset();
  for (const key of ['name', 'age', 'height', 'weight', 'diabetesType', 'dayInsulinName', 'dayInsulinTimes', 'nightInsulinName', 'nightInsulinTimes']) {
    if (profile[key] != null) form.elements[key].value = profile[key];
  }
  profileDialog.showModal();
}

function openReport() {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 1);
  $('#reportStart').value = dateKey(start);
  $('#reportEnd').value = dateKey(today);
  $('#reportError').textContent = '';
  reportDialog.showModal();
}

function measurementsFor(date) {
  const key = dateKey(date);
  return entries.filter((entry) => entry.dateTime?.slice(0, 10) === key && entry.glucose !== '' && entry.glucose != null)
    .map((entry) => ({ time: entry.dateTime.slice(11, 16), value: Number(String(entry.glucose).replace(',', '.')), unit: entry.unit || 'mmol/L' }))
    .filter((measurement) => Number.isFinite(measurement.value));
}

function averageLabel(measurements) {
  if (!measurements.length) return '—';
  const groups = new Map();
  for (const measurement of measurements) {
    if (!groups.has(measurement.unit)) groups.set(measurement.unit, []);
    groups.get(measurement.unit).push(measurement.value);
  }
  return [...groups].map(([unit, values]) => `${(values.reduce((sum, value) => sum + value, 0) / values.length).toLocaleString(locale(), { minimumFractionDigits: 1, maximumFractionDigits: 1 })} ${escapeHtml(unit)} (n=${values.length})`).join('<br>');
}

function mondayOf(date) {
  const monday = new Date(date);
  monday.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return monday;
}

function generateReport() {
  const startValue = $('#reportStart').value;
  const endValue = $('#reportEnd').value;
  const error = $('#reportError');
  error.textContent = '';
  if (!startValue || !endValue || startValue > endValue) { error.textContent = 'Ellenőrizd a kezdő és záró dátumot.'; return; }
  const start = fromKey(startValue);
  const end = fromKey(endValue);
  const weeks = new Map();
  for (let day = new Date(start); day <= end; day.setDate(day.getDate() + 1)) {
    const current = new Date(day);
    const weekStart = mondayOf(current);
    const weekKey = dateKey(weekStart);
    if (!weeks.has(weekKey)) weeks.set(weekKey, { days: [] });
    weeks.get(weekKey).days.push({ date: current, measurements: measurementsFor(current) });
  }
  const sections = [...weeks.values()].map((week) => {
    const actualStart = week.days[0].date;
    const actualEnd = week.days.at(-1).date;
    const all = week.days.flatMap((day) => day.measurements);
    const weekRange = `${new Intl.DateTimeFormat(locale(), { month: 'short', day: 'numeric' }).format(actualStart)} – ${new Intl.DateTimeFormat(locale(), { month: 'short', day: 'numeric', year: 'numeric' }).format(actualEnd)}`;
    const rows = week.days.map((day) => {
      const dateLabel = new Intl.DateTimeFormat(locale(), { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }).format(day.date);
      const reading = day.measurements.length ? day.measurements.map((measurement) => `${escapeHtml(measurement.time)} — ${measurement.value.toLocaleString(locale())} ${escapeHtml(measurement.unit)}`).join('<br>') : t('Nincs mérés');
      return `<tr><td>${escapeHtml(dateLabel)}</td><td>${reading}</td><td>${averageLabel(day.measurements)}</td></tr>`;
    }).join('');
    return `<section class="week"><h2>${escapeHtml(t('Hét:'))} ${escapeHtml(weekRange)}</h2><p class="weekly-average">${escapeHtml(t('Heti átlag:'))} <strong>${averageLabel(all)}</strong></p><table><thead><tr><th>${escapeHtml(t('Nap'))}</th><th>${escapeHtml(t('Mért vércukor'))}</th><th>${escapeHtml(t('Napi átlag'))}</th></tr></thead><tbody>${rows}</tbody></table></section>`;
  }).join('');
  const rangeLabel = `${new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'long', day: 'numeric' }).format(start)} – ${new Intl.DateTimeFormat(locale(), { year: 'numeric', month: 'long', day: 'numeric' }).format(end)}`;
  const printWindow = window.open('', '_blank');
  if (!printWindow) { error.textContent = 'A böngésző letiltotta a jelentés ablakát. Engedélyezd az előugró ablakokat, majd próbáld újra.'; return; }
  printWindow.document.open();
  printWindow.document.write(`<!doctype html><html lang="hu"><head><meta charset="utf-8"><title>Vércukor-jelentés</title><style>body{font:14px -apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;color:#25342e;margin:28px auto;max-width:900px;padding:0 24px}h1{font-size:25px;margin:0 0 6px}.range,.note{color:#68766d}.week{margin:24px 0;break-inside:avoid}.week h2{font-size:17px;margin:0 0 7px;padding-bottom:7px;border-bottom:1px solid #dfe7e0}.weekly-average{background:#eef5ef;padding:9px 11px;border-radius:7px}.weekly-average span{color:#69766d;font-size:12px}table{width:100%;border-collapse:collapse;font-size:12px}th,td{text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid #e6ece7}th{background:#f5f8f5;color:#59675e}.note{font-size:11px;line-height:1.5;margin-top:24px}@media print{body{margin:0 auto;padding:0 10mm}.week{break-inside:avoid}h1{font-size:21px}thead{display:table-header-group}}</style></head><body><h1>Vércukor-jelentés</h1><p class="range">Időszak: ${escapeHtml(rangeLabel)}</p>${sections}<p class="note">A napi és heti átlagok a rögzített mérések számtani átlagai. A különböző mértékegységeket külön számoltuk; a „n” a figyelembe vett mérések számát jelöli. Ha az időszak nem teljes hetet fed le, a heti átlag csak a kiválasztott időszak napjait veszi figyelembe. A jelentés naplóadatokat mutat, nem ad kezelési javaslatot.</p><script>window.addEventListener('load',()=>setTimeout(()=>window.print(),250))<\/script></body></html>`);
  printWindow.document.close();
  reportDialog.close();
}

$('#authModeToggle').addEventListener('click', () => setSignupMode(!signupMode));
$('#forgotPasswordButton').addEventListener('click', () => {
  $('#passwordResetRequestForm').reset();
  $('#passwordResetRequestForm').elements.email.value = authForm.elements.email.value.trim();
  $('#passwordResetRequestError').textContent = '';
  passwordResetRequestDialog.showModal();
});

$('#passwordResetRequestForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submit = $('#passwordResetRequestSubmit');
  const errorLabel = $('#passwordResetRequestError');
  const email = String(new FormData(form).get('email')).trim();
  errorLabel.textContent = '';
  submit.disabled = true;
  localStorage.setItem('diabetes-password-reset-requested-at', String(Date.now()));
  try {
    const { error } = await window.diabetesSupabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}${window.location.pathname}`
    });
    if (error) throw error;
    passwordResetRequestDialog.close();
    showAuthMessage(t('A kérés elkészült. Ha az e-mail-címhez tartozik fiók, hamarosan megérkezik a levél. Nézd meg a spam mappát is.'));
  } catch (error) {
    localStorage.removeItem('diabetes-password-reset-requested-at');
    if (error.code === 'over_email_send_rate_limit') {
      errorLabel.textContent = t('A Supabase jelenlegi levelezője elérte az óránkénti korlátot. Várj egy órát, vagy állítsunk be saját SMTP-levelezőt.');
    } else if (error.code === 'email_address_not_authorized') {
      errorLabel.textContent = t('A Supabase alapértelmezett levelezője csak a projekt csapattagjainak címére küld. Saját SMTP-levelezőt kell beállítani.');
    } else {
      errorLabel.textContent = `${t('Nem sikerült elküldeni a helyreállító e-mailt:')} ${error.message || t('Ismeretlen hiba')}`;
    }
  } finally {
    submit.disabled = false;
  }
});

$('#passwordUpdateForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const password = String(data.get('password'));
  const passwordConfirm = String(data.get('passwordConfirm'));
  const errorLabel = $('#passwordUpdateError');
  const submit = $('#passwordUpdateSubmit');
  errorLabel.textContent = '';
  if (password !== passwordConfirm) {
    errorLabel.textContent = t('A két jelszó nem egyezik.');
    return;
  }
  submit.disabled = true;
  try {
    const { error } = await window.diabetesSupabase.auth.updateUser({ password });
    if (error) throw error;
    form.reset();
    localStorage.removeItem('diabetes-password-reset-requested-at');
    window.history.replaceState({}, document.title, window.location.pathname);
    recoveryPending = false;
    passwordUpdateDialog.close();
    const { data: sessionData, error: sessionError } = await window.diabetesSupabase.auth.getSession();
    if (sessionError) throw sessionError;
    if (!sessionData.session?.user) throw new Error(t('A jelszó megváltozott, de a munkamenet lejárt. Jelentkezz be az új jelszóval.'));
    await handleAuthSession(sessionData.session);
    if (currentUser?.id === sessionData.session.user.id) {
      const profileIntro = $('#profileDialog .dialog-intro');
      openProfile();
      profileIntro.textContent = t('Sikerült megváltoztatni a jelszót, megnyitottuk a profilodat.');
      profileDialog.addEventListener('close', () => {
        profileIntro.textContent = t('Az adatok segítenek személyessé tenni a naplódat, és a saját fiókodba kerülnek.');
      }, { once: true });
    }
  } catch (error) {
    errorLabel.textContent = `${t('Nem sikerült megváltoztatni a jelszót:')} ${error.message || t('Ismeretlen hiba')}`;
  } finally {
    submit.disabled = false;
  }
});

authForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  showAuthMessage('');
  const submit = $('#authSubmit');
  submit.disabled = true;
  submit.textContent = t(signupMode ? 'Regisztráció…' : 'Belépés…');
  const email = String(new FormData(authForm).get('email')).trim();
  const password = String(new FormData(authForm).get('password'));
  try {
    if (signupMode) {
      const { data, error } = await window.diabetesSupabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
      if (error) throw error;
      if (data.session) await handleAuthSession(data.session);
      else showAuthMessage(t('Elindítottuk a regisztrációt. Nyisd meg a megerősítő levelet, és kattints a benne lévő hivatkozásra.'));
    } else {
      const { data, error } = await window.diabetesSupabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await handleAuthSession(data.session);
    }
  } catch (error) {
    showAuthMessage(error.message || t('Nem sikerült csatlakozni. Próbáld újra.'), true);
  } finally {
    submit.disabled = false;
    submit.textContent = signupMode ? 'Regisztráció' : 'Belépés';
  }
});

$('#signOutButton').addEventListener('click', async () => {
  const { error } = await window.diabetesSupabase.auth.signOut();
  if (error) alert(`Nem sikerült kilépni: ${error.message}`);
});

$('#prevMonth').addEventListener('click', () => { viewMonth.setMonth(viewMonth.getMonth() - 1); renderCalendar(); });
$('#nextMonth').addEventListener('click', () => { viewMonth.setMonth(viewMonth.getMonth() + 1); renderCalendar(); });
$('#todayButton').addEventListener('click', () => { selected = new Date(); selected.setHours(0, 0, 0, 0); viewMonth = new Date(selected.getFullYear(), selected.getMonth(), 1); render(); });

$$('[data-view]').forEach((button) => button.addEventListener('click', () => {
  const isDay = button.dataset.view === 'day';
  activeView = button.dataset.view;
  if (isDay) { selected = new Date(); selected.setHours(0, 0, 0, 0); viewMonth = new Date(selected.getFullYear(), selected.getMonth(), 1); render(); }
  else render();
  if (innerWidth <= 760 && isDay) $('.day-panel').scrollIntoView({ behavior: 'smooth', block: 'start' });
  else if (innerWidth <= 760) window.scrollTo({ top: 0, behavior: 'smooth' });
  $$('[data-view]').forEach((item) => item.classList.toggle('active', item.dataset.view === button.dataset.view));
}));

$('#languageSelect').addEventListener('change', (event) => applyLanguage(event.currentTarget.value));

['addEntryButton', 'dayAddButton', 'dayAddText', 'mobileAddButton'].forEach((id) => $('#' + id).addEventListener('click', openEntry));
$('#entryForm').elements.timePreset.addEventListener('change', (event) => applyEntryTimePreset(event.currentTarget.value));
['profileButton', 'mobileProfileButton'].forEach((id) => $('#' + id).addEventListener('click', openProfile));
$('#reportButton').addEventListener('click', openReport);
$('#generateReportButton').addEventListener('click', generateReport);
$$('.close-dialog').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));

$('#entryForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const data = new FormData(form);
  const glucose = numericOrNull(data.get('glucose'));
  const insulinUnits = numericOrNull(data.get('insulinUnits'));
  const note = String(data.get('note')).trim();
  if (glucose == null && insulinUnits == null && !note) { $('#entryError').textContent = 'Adj meg legalább egy adatot vagy megjegyzést.'; return; }
  const dateValue = String(data.get('dateTime'));
  const row = {
    user_id: currentUser.id,
    date_time: new Date(dateValue).toISOString(),
    glucose,
    glucose_unit: glucose == null ? null : data.get('unit'),
    insulin_type: insulinUnits == null ? null : data.get('insulinType'),
    insulin_units: insulinUnits,
    note: note || null
  };
  const { data: saved, error } = await window.diabetesSupabase.from('diabetes_entries').insert(row).select('*').single();
  if (error) { $('#entryError').textContent = `Nem sikerült menteni: ${error.message}`; return; }
  entries.push(mapEntry(saved));
  selected = fromKey(dateValue.slice(0, 10));
  viewMonth = new Date(selected.getFullYear(), selected.getMonth(), 1);
  entryDialog.close();
  render();
});

$('#profileForm').addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const row = {
    user_id: currentUser.id,
    name: String(data.get('name')).trim() || null,
    age: numericOrNull(data.get('age')),
    height_cm: numericOrNull(data.get('height')),
    weight_kg: numericOrNull(data.get('weight')),
    diabetes_type: data.get('diabetesType') || null,
    day_insulin_name: String(data.get('dayInsulinName')).trim() || null,
    day_insulin_times: numericOrNull(data.get('dayInsulinTimes')),
    night_insulin_name: String(data.get('nightInsulinName')).trim() || null,
    night_insulin_times: numericOrNull(data.get('nightInsulinTimes'))
  };
  const { error } = await window.diabetesSupabase.from('diabetes_profiles').upsert(row, { onConflict: 'user_id' });
  if (error) { alert(`Nem sikerült menteni a profilt: ${error.message}`); return; }
  profile = mapProfile(row);
  profileDialog.close();
  render();
});

for (const dialog of $$('dialog')) dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });

if (!config?.url || !config?.publishableKey || !clientLibrary?.createClient) {
  authGate.hidden = false;
  showAuthMessage('Hiányzik a Supabase webes beállítása. Ellenőrizd a supabase-config.js fájlt és az internetkapcsolatot.', true);
} else {
  window.diabetesSupabase = clientLibrary.createClient(config.url, config.publishableKey);
  window.diabetesSupabase.auth.onAuthStateChange((event, session) => {
    if (event === 'PASSWORD_RECOVERY') {
      showPasswordUpdate();
      return;
    }
    queueMicrotask(() => handleAuthSession(session));
  });
  window.diabetesSupabase.auth.getSession().then(({ data, error }) => {
    if (error && (recoveryPending || hasAuthRedirectError)) showRecoveryLinkError();
    else if (error) showAuthMessage(`${t('Nem sikerült ellenőrizni a bejelentkezést:')} ${error.message}`, true);
    else if (hasAuthRedirectError) showRecoveryLinkError();
    else if (recoveryPending && data.session) showPasswordUpdate();
    else if (recoveryPending) showRecoveryLinkError();
    else handleAuthSession(data.session);
  });
}

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', async () => {
    try {
      const registration = await navigator.serviceWorker.register('./sw.js?v=12', { updateViaCache: 'none' });
      await registration.update();
    } catch {
      // The app remains usable when service worker updates are unavailable.
    }
  });
}

applyLanguage(language);
