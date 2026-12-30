# Proiect PAW – Iliescu Daria – 1343a

**Calculul variantei:** numele de familie **Iliescu** are 7 litere, deci L = 7.
V = (L mod 4) + 1 = (7 mod 4) + 1 = 3 + 1 = **4** → varianta **V4**.

## Pe scurt

Site-ul are patru pagini, cu două subiecte care îmi plac: filmul **Avengers: Doomsday** și **Japonia**, destinația mea de vis. Prima pagină prezintă site-ul și trimite spre cele două subiecte. Pagina 1 este despre film: ce filme trebuie văzute înainte, recenzia mea și două fotografii făcute de mine la premieră. Pagina 2 descrie cele 9 orașe din călătoria mea de 21 de zile prin Japonia, ceremonia ceaiului și un tabel cu planul călătoriei. Pagina 3 este o mică aplicație în care îmi planific bugetul pentru această călătorie, cu autentificare, tabel și formular. Site-ul are două stiluri, mov și verde, între care se poate trece cu un buton din antet. Tot codul JavaScript este în fișierul `js/scripturi.js`.

Site-ul publicat: https://dariailiescu15.github.io/Laboratoare/1343a/IliescuDaria/proiect/

### Varianta V4

| Cerință | Varianta V4 |
|---|---|
| Schema `stil1.css` | mov: #6C3483, #F4ECF7, #C39BD3, #4A235A |
| Schema `stil2.css` | verde: #66B032, #EBF7E3, #9BD770, #375F1B |
| Imaginea animată | 15% din lățime, 6 pași |
| Tabelele | 85% din lățime, centrate |
| Câmpul numeric (D) | `cantitate`: număr întreg între 1 și 99 |

## Subiectele alese

1. **Cinematografie – Avengers: Doomsday** (`pagina1.html`), pagina cu tema verde.
2. **Turism – Destinația de vis: Japonia** (`pagina2.html`), pagina cu tema mov.

Aplicația de pe `pagina3.html` este legată de al doilea subiect: este bugetul călătoriei în Japonia.

## Cum se deschide

- Online, la adresa de mai sus.
- Local, în VS Code, cu **Live Server** (click dreapta pe `index.html` → *Open with Live Server*). Pagina 3 are nevoie de un server, deoarece `fetch` nu poate citi `date/date.json` când fișierul este deschis direct din folder (adresă `file://`).

## Structura proiectului

```
proiect/
  index.html        pagina de prezentare
  pagina1.html      Avengers: Doomsday (listă, imagini)
  pagina2.html      Japonia (tabel)
  pagina3.html      aplicația cu bugetul călătoriei
  README.md         acest fișier
  css/
    stil1.css       schema mov, chenar de 5 px
    stil2.css       schema verde, chenar de 10 px
  js/
    scripturi.js    tot codul JavaScript
  date/
    date.json       cele 13 cheltuieli inițiale
  img/              logoul, mascota, fotografiile proprii și pozele orașelor
```

---

## Ce conține fiecare fișier

### Elementele comune ale celor patru pagini

Toate paginile au în `<head>` legătura spre stil, `<link id="stil" rel="stylesheet" href="css/stil1.css">`, urmată imediat de `<script src="js/scripturi.js"></script>`. Scriptul este pus aici, și nu la sfârșitul paginii, pentru ca stilul salvat să se aplice înainte ca pagina să apară pe ecran. Astfel pagina nu „clipește” cu stilul vechi.

În `<body>`, fiecare pagină are aceleași patru părți:

- **antetul** `<div id="antet">`: titlul „Proiect PAW” cu logoul meu mic și rotund (`img/logo.png`), un paragraf cu descrierea paginii sau mesajul de bun venit și cele două butoane, „Schimbă stilul” și „Schimbă fundalul”;
- **meniul** `<nav>`: o listă neordonată cu linkurile Acasă, Avengers: Doomsday, Japonia și Aplicația. Linkul paginii curente are clasa `activ`;
- **secțiunea principală** `<div id="main">`: conținutul este într-un panou (`<div class="panou">`), iar fundalul secțiunii `main` se vede ca o ramă în jurul lui;
- **footerul**: „Copyright FSA gr. 1343 2026–2027 – Iliescu Daria”.

Pe paginile 1–3, `<body>` are o clasă de temă: `tema-verde` pe pagina despre Avengers, `tema-mov` pe paginile despre Japonia și pe aplicație. Datorită ei, conținutul paginii despre film rămâne verde, iar cel despre Japonia rămâne mov, indiferent de stilul ales. Antetul, meniul, secțiunea principală și footerul urmează schema stilului activ.

### `index.html` – pagina de prezentare

- **„Despre site”**: un paragraf în care explic ce subiecte am ales și de ce.
- **„Subiectele mele”**: două casete albe așezate una lângă alta (`<div class="subiect verde">` și `<div class="subiect mov">`), fiecare cu titlul subiectului și un link „Citește mai mult” spre pagina lui. Linia colorată de sus și culoarea textului arată tema fiecărui subiect: verde pentru Avengers și mov pentru Japonia. La trecerea mouse-ului, linkul se colorează.
- **Imaginea animată**: mascota site-ului, Doctor Doom (`img/doom.png`, clasa `animata`), care se mișcă de la stânga la dreapta și înapoi.
- **„Linkuri utile”**: trei linkuri externe (pagina oficială Marvel a filmului, filmul pe IMDb și ghidul oficial de turism al Japoniei), toate cu `target="_blank"`, deci se deschid într-o filă nouă.

### `pagina1.html` – Avengers: Doomsday

Conținutul este organizat pe două coloane (`.film`). În stânga este textul (`.film-text`), iar în dreapta cele două fotografii, una sub alta (`.film-poze`).

- **Titluri pe două niveluri**: `<h2>` pentru titlul paginii și `<h3>` pentru fiecare secțiune.
- **„Despre film”**: când a apărut și de ce este important.
- **„Filme de văzut înainte”**: un paragraf scris de mine și o listă ordonată (`<ol>`) cu cele 16 filme și seriale, în ordinea apariției. Cele 6 mai importante au clasa `important` și sunt evidențiate cu verde (X-Men, X2, Endgame, Loki, Doctor Strange in the Multiverse of Madness și The Fantastic Four: First Steps).
- **„Recenzia mea”**: părerea mea despre film.
- **„Nota mea comparativ cu IMDb”**: 8/10 nota mea, 6,7/10 media de pe IMDb.
- **Fotografiile proprii**: `foto-proprie-1.jpg` și `foto-proprie-2.jpg`, făcute de mine la premiera de la CINEMAX Veranda Mall. Fiecare este într-un `<figure>`, cu descrierea în `<figcaption>`, și are clasa `foto-proprie`. După această clasă le găsește JavaScript-ul ca să le facă alb-negru.
- **Imaginea animată**: logoul filmului (`img/avengers-doomsday.png`, clasa `animata`), sub cele două coloane.

### `pagina2.html` – Japonia

- **Titluri pe trei niveluri**: `<h2>` pentru titlul paginii, `<h3>` pentru secțiuni și `<h4>` pentru fiecare oraș.
- **„De ce Japonia”**: de ce este destinația mea de vis.
- **„Orașele din călătoria mea”**: 9 secțiuni (`<div class="oras">`), pentru Tokyo, Kamakura, Kawaguchiko, Takayama, Kanazawa, Kyoto, Nara, Osaka și Hiroshima. Fiecare are textul în stânga (`.oras-text`, 70% din lățime), cu „Pe scurt, istoria:” și „Ce poți face:”, iar fotografia orașului în dreapta (`.oras-poza`, 25% din lățime).
- **„Ceremonia ceaiului”**: aceeași așezare, cu text în stânga și imagine în dreapta.
- **„Călătoria mea perfectă: 21 de zile”**: titlul are `id="titluCalatorie"`. Pe el se dă click ca să apară paragrafele adăugate cu JavaScript.
- **Tabelul** (`id="tabelCalatorie"`) are antetul Regiune | Oraș | Zilele | Ce vreau să fac și 11 rânduri în total: antetul, câte un rând pentru fiecare din cele 9 orașe și rândul cu totalul. Celulele cu regiunea sunt unite cu `rowspan` peste orașele ei: Kanto peste 2 orașe, Chubu peste 3 și Kansai peste 3. În rândul de total, „Total” ocupă două coloane, cu `colspan="2"`, urmat de „21 de zile” și „9 orașe”.

### `pagina3.html` – aplicația cu bugetul călătoriei

Pagina are trei părți:

1. **Autentificarea** (`#formAutentificare`): câmpurile Nume și Parolă și butoanele „Înregistrare” și „Autentificare”. Mesajul de bun venit sau de eroare apare în paragraful `#mesajAutentificare`, nu într-un `alert`.
2. **Gestiunea datelor** (`<div id="gestiune" style="display: none;">`): partea ascunsă până la autentificare. Conține:
   - tabelul cu cheltuielile, cu antetul Categorie | Descriere | Preț (lei) | Cantitate | Total (lei) | Acțiuni. Rândurile nu sunt scrise în HTML, ci create din JavaScript în `<tbody id="corpTabel">`;
   - totalul bugetului (`#totalBuget`);
   - butonul „Reîncarcă de pe server” și locul pentru mesajul despre date (`#mesajDate`).
3. **Formularul** (`#formCheltuiala`, cu `novalidate`): câmpurile Categorie, Descriere, Preț și Cantitate și butoanele „Adaugă” și „Renunță”. Același formular servește și la adăugare, și la modificare. Titlul lui (`#titluFormular`) și textul butonului se schimbă când modific o cheltuială. Erorile apar lângă formular, în `#mesajeFormular`. Atributul `novalidate` oprește validarea automată a browserului, pentru ca toate verificările să le facă JavaScript-ul meu și să afișeze mesajele mele.

### `css/stil1.css` și `css/stil2.css`

Cele două fișiere au aceleași reguli. Diferă doar culorile (stil1 este mov, stil2 este verde) și grosimea chenarului imaginilor (5 px, respectiv 10 px). Fiecare schemă folosește, ca accent, și culorile celeilalte (de exemplu, linia de sub antet este verde în stil1 și mov în stil2), ca cele două subiecte să se potrivească între ele.

- **Antetul, meniul, secțiunea principală și footerul** au ca fundal culorile 1, 2, 3 și 4 din schemă. Titlurile folosesc fontul Georgia, iar restul textului fontul Arial.
- **Meniul**: `nav ul` fără buline (`list-style: none`), elementele `li` unul lângă altul (`display: inline-block`). Fiecare link arată ca un buton alb cu contur, își schimbă culoarea la `:hover`, iar linkul cu clasa `activ` are fundalul închis la culoare.
- **Imaginile**: `img { border: 5px solid #F4ECF7; }` în stil1 și `10px solid #EBF7E3` în stil2, adică chenarul în culoarea 2.
- **Imaginea animată** (`.animata`): are 15% din lățime și `position: relative`, iar animația `oscilare` îi schimbă proprietatea `left`. Animația durează 12 secunde și are `steps(6)`, deci 6 pași spre dreapta și 6 înapoi, câte un pas pe secundă. În `@keyframes`, imaginea pleacă de la `left: 0%`, ajunge la `left: 85%` (100% minus cele 15% ale imaginii, ca să atingă marginea din dreapta) și se întoarce la `0%`.
- **Tabelele**: au 85% din lățime și sunt centrate cu `margin-left: auto` și `margin-right: auto`. Chenarele sunt contopite cu `border-collapse: collapse`, iar rândurile pare și impare au culori diferite cu `tr:nth-child(odd)` și `tr:nth-child(even)`.
- **Prima pagină**: casetele `.subiect`, puse una lângă alta, cu linia de sus verde (`.verde`) sau mov (`.mov`).
- **Temele paginilor**: `.tema-verde` și `.tema-mov` colorează fundalul panoului, titlurile, linkurile și tabelele în culoarea subiectului.
- **Așezarea pe două coloane**: `.oras-text` / `.oras-poza` (70% / 25%) pe pagina 2 și `.film-text` / `.film-poze` (60% / 35%) pe pagina 1, cu `display: inline-block`.
- **Lista de filme**: `li.important` evidențiază filmele importante cu fundal verde și text îngroșat.
- **Logoul**: mic și rotund (`border-radius: 50%`), aliniat pe mijloc cu titlul (`vertical-align: middle`).
- **Butoanele din antet** (`#antet button`) arată ca butoanele din meniu. Titlul `#titluCalatorie` are `cursor: pointer`, ca să se vadă că se poate da click pe el.
- **Aplicația**: etichetele din formulare au aceeași lățime, ca toate câmpurile să fie aliniate. Mesajele de succes sunt verzi (`.succes`), cele de eroare roșii (`.eroare`).

### `js/scripturi.js`

Fișierul este legat de toate cele patru pagini și are șase părți:

1. **Stilul salvat.** Rulează imediat, cât timp se încarcă `<head>`. Citește din Local Storage cheia `stil` și, dacă există, schimbă cu `setAttribute("href", …)` fișierul CSS din `<link id="stil">`.
2. **Butonul „Schimbă stilul”.** Dacă `href` este `css/stil1.css`, îl schimbă în `css/stil2.css`, altfel înapoi. Salvează alegerea cu `localStorage.setItem("stil", …)`, deci toate paginile se deschid apoi cu ultimul stil ales.
3. **Butonul „Schimbă fundalul”.** Schimbă culoarea de fundal a secțiunii `#main`, alternativ, între culoarea 3 a stilului activ (cea din CSS) și culoarea 3 a celeilalte scheme: `#9BD770` când stilul activ este stil1, `#C39BD3` când este stil2. Pentru a reveni la culoarea din CSS, șterge stilul pus din JavaScript (`style.backgroundColor = ""`).
4. **Fotografiile alb-negru.** Găsește fotografiile cu `getElementsByClassName("foto-proprie")`. Pentru fiecare, la `mouseover` pune `filter: grayscale(100%)`, iar la `mouseout` scoate filtrul, deci fotografia redevine color.
5. **Paragrafele de pe pagina 2.** La click pe titlul „Călătoria mea perfectă: 21 de zile”, creează două paragrafe cu `createElement("p")`. Pe primul îl pune imediat înaintea tabelului cu `insertBefore(paragraf, tabel)`. Pe al doilea îl pune imediat după tabel, cu `insertBefore(paragraf, tabel.nextSibling)`, adică înaintea elementului care urmează după tabel. Variabila `paragrafeAdaugate` ține minte că paragrafele au fost adăugate, așa că al doilea click nu mai adaugă nimic. Codul rulează doar dacă pe pagină există `#titluCalatorie`, adică doar pe pagina 2.
6. **Aplicația.** Pornește doar dacă pe pagină există `#formAutentificare`, adică doar pe pagina 3, și apelează funcția `pornesteAplicatia()`.

Părțile 2–6 sunt în `window.onload`. Scriptul este încărcat în `<head>`, înainte ca butoanele, imaginile și tabelul să existe, iar `window.onload` așteaptă până se încarcă toată pagina.

**Funcția `pornesteAplicatia()`** conține tot codul de pe pagina 3:

- **Cheile din Local Storage**: datele se salvează sub cheia `proiect_iliescu-daria`, cum cere fișa, iar conturile sub cheia `proiect_iliescu-daria_utilizatori`.
- **`afiseazaMesaj(element, text, eSucces)`** scrie un mesaj în pagină și îi dă clasa `succes` (verde) sau `eroare` (roșu).
- **Înregistrarea** verifică să nu fie gol numele sau parola și să nu existe deja un cont cu același nume. Conturile sunt un obiect de forma `{ "nume": "parolă" }`, salvat ca text cu `JSON.stringify` și citit înapoi cu `JSON.parse`.
- **Autentificarea** verifică dacă există numele și dacă parola se potrivește. Dacă da, afișează „Bun venit, nume!” și face vizibilă partea de gestiune (`display = "block"`). Altfel, afișează „Ne pare rău, numele sau parola nu sunt corecte.”
- **Încărcarea datelor**: la deschiderea paginii, dacă există date salvate în Local Storage, le folosește pe acelea. Altfel (la prima deschidere), le aduce din `date/date.json` cu `fetch`. Funcția `incarcaDeLaServer()` citește fișierul, transformă răspunsul în tablou cu `.json()`, salvează datele, redesenează tabelul și afișează un mesaj. Dacă nu reușește (de exemplu, fără Live Server), afișează o eroare în `.catch`. Butonul „Reîncarcă de pe server” apelează aceeași funcție.
- **`deseneazaTabel()`** golește tabelul și îl reconstruiește din tabloul `cheltuieli`. Pentru fiecare cheltuială creează un rând (`tr`) cu celulele lui (`td`), calculează totalul rândului (preț × cantitate) și adaugă butoanele „Modifică” și „Șterge”. Fiecare buton ține minte poziția rândului în atributul `data-index`. La final afișează „Total buget: … lei”.
- **`modifica(index)`** completează formularul cu datele cheltuielii, pune poziția ei în variabila `indexModificat` și schimbă titlul formularului în „Modifică cheltuiala” și butonul în „Salvează modificarea”.
- **`sterge(index)`** cere confirmare cu `confirm(...)`. Doar dacă utilizatorul apasă OK, scoate cheltuiala din tablou cu `splice`, salvează datele și redesenează tabelul.
- **`golesteFormular()`** golește câmpurile (`reset()`), pune `indexModificat` înapoi la -1 și readuce titlul și butonul la „Adaugă”. Butonul „Renunță” o apelează.
- **Trimiterea formularului**: `preventDefault()` oprește reîncărcarea paginii. Apoi urmează validarea: categoria și descrierea nu pot fi goale sau formate doar din spații (verificare cu `trim()`), prețul trebuie să fie un număr mai mare sau egal cu 0, iar cantitatea, regula variantei V4, trebuie să fie un număr întreg între 1 și 99 (verificare cu `Number.isInteger`). Toate erorile se adună într-un tablou și se afișează împreună lângă formular, iar înregistrarea greșită nu se salvează. Dacă datele sunt corecte și `indexModificat` este -1, cheltuiala se adaugă la sfârșitul tabloului (`push`). Altfel, înlocuiește cheltuiala de la poziția `indexModificat`. După fiecare operație, datele se salvează în Local Storage și tabelul se redesenează.

### `date/date.json`

Fișierul conține un tablou cu **13 cheltuieli**, fiecare cu 4 câmpuri: `categorie`, `descriere`, `pret` și `cantitate`, ultimul fiind câmpul numeric al variantei. Cheltuielile sunt grupate pe categorii: Transport (biletul de avion și Japan Rail Pass), Cazare (Tokyo, ryokanul din Kawaguchiko și Kyoto), Mâncare, Activități (teamLab, ceremonia ceaiului, feribotul spre Miyajima) și Suveniruri (haine, figurine anime, produse de skincare, ceai matcha). Totalul inițial este de 19.930 de lei.

### `img/`

- `logo.png`: logoul meu cu inițialele DI, folosit în antet;
- `doom.png`: mascota animată de pe prima pagină. Este un PNG cu fundal transparent;
- `avengers-doomsday.png`: logoul filmului, animat, pe pagina 1;
- `foto-proprie-1.jpg` și `foto-proprie-2.jpg`: fotografiile făcute de mine la premiera filmului;
- `tokyo.jpg`, `kamakura.jpg`, `fuji.jpg`, `takayama.jpg`, `kanazawa.jpg`, `kyoto.jpg`, `nara.jpg`, `osaka.jpg`, `hiroshima.jpg` și `tea.png`: imaginile de pe pagina 2.

**De ce mascota și logoul filmului nu au chenar:** sunt imagini PNG cu fundal transparent. Un chenar ar fi desenat un pătrat în jurul unei imagini fără fundal și ar fi arătat urât. De aceea regula `.animata` are `border: none`. Toate celelalte imagini au chenarul cerut, de 5 px sau de 10 px.

**De ce logoul este în antet:** l-am pus lângă titlul „Proiect PAW”, ca să apară pe toate paginile, ca la un site adevărat.

---

## Jurnal de lucru

### A. HTML

Am construit cele patru pagini cu aceeași structură: antet, meniu, secțiunea principală și footer. Apoi am scris conținutul: pe pagina 1 lista de filme și recenzia, pe pagina 2 orașele și tabelul cu `rowspan` și `colspan`. **Problemă:** în `index.html` aveam un `</div>` în plus, care închidea `#main` prea devreme, iar restul paginii nu mai era în panou. **Rezolvare:** am numărat etichetele de deschidere și de închidere și am șters eticheta în plus. Tot aici, imaginile nu se mai vedeau după ce am scris în cod numele `foto-proprie-1.jpg`, pentru că fișierele aveau încă numele vechi. Le-am redenumit exact cum cere fișa.

### B. CSS

Am făcut `stil1.css` cu schema mov și `stil2.css` cu schema verde, cu meniul orizontal, chenarele imaginilor, animația cu 6 pași și tabelele centrate. Am adăugat și temele, ca pagina despre film să fie verde, iar cea despre Japonia mov. **Problemă:** după ce am scris `stil1.css`, o parte din stiluri nu se aplicau. Lipsea un `;` după fundalul din `#antet` și o acoladă `}` după `nav a.activ`. **Rezolvare:** am găsit greșelile și le-am corectat. Altă dată, modificările nu apăreau pe GitHub Pages. Am aflat că browserul păstrează CSS-ul vechi și că trebuie să reîncarc pagina cu Ctrl+F5.

### C. JavaScript – pagini și evenimente

Am scris în `scripturi.js` butonul care schimbă stilul și îl ține minte în Local Storage, butonul care schimbă fundalul, fotografiile care devin alb-negru și cele două paragrafe de pe pagina 2. **Problemă:** scriptul este în `<head>`, ca stilul salvat să se aplice imediat, dar atunci butoanele nu există încă atunci când rulează codul. **Rezolvare:** am pus restul codului în `window.onload`, care așteaptă încărcarea paginii. După ce am urcat scriptul pe GitHub, butoanele din antet apăreau gri, pentru că nu urcasem și CSS-ul nou. Am urcat apoi `stil1.css` și `stil2.css`.

**Evenimentul ales:** paragrafele se adaugă la **click pe titlul „Călătoria mea perfectă: 21 de zile”** de pe `pagina2.html`, chiar deasupra tabelului. Al doilea click nu mai adaugă nimic.

### D. JavaScript – aplicația cu date

Am făcut aplicația pentru bugetul călătoriei, cu înregistrare și autentificare, încărcarea datelor din `date.json`, tabelul cu totalul bugetului, adăugare, modificare, ștergere cu confirmare și validarea formularului. **Problemă:** când am deschis pagina direct din folder, tabelul rămânea gol, pentru că `fetch` nu poate citi fișiere fără un server. **Rezolvare:** am deschis proiectul cu Live Server și datele s-au încărcat. La validare, o cantitate ca 2.5 trecea drept număr. Am folosit `Number.isInteger`, ca să fie acceptate doar numerele întregi între 1 și 99.

---

## Tehnici care nu au fost la laborator

**HTML**
- `<figure>` și `<figcaption>`: grupează o imagine cu descrierea ei. Descrierea apare sub fotografie (pagina 1).

**CSS**
- `@keyframes` și `animation: oscilare 12s steps(6) infinite`: `@keyframes` spune unde este imaginea la 0%, 50% și 100% din animație, iar `steps(6)` face ca mișcarea să se facă în 6 pași, nu continuu.
- `position: relative` și `left`: imaginea poate fi mutată față de locul ei normal. Animația schimbă valoarea `left`.
- `margin-left: auto; margin-right: auto`: marginile egale, calculate automat, centrează tabelul.
- `line-height`: distanța dintre rânduri, la descrierile fotografiilor.
- `letter-spacing`: spațiul dintre litere, la titlul din antet.
- `vertical-align: middle`: aliniază logoul pe mijlocul rândului de text.
- `filter: grayscale(100%)`: afișează imaginea alb-negru. Îl pun din JavaScript.

**JavaScript**
- `window.onload`: rulează codul abia după ce s-a încărcat toată pagina.
- `setAttribute` și `getAttribute`: schimbă sau citesc un atribut al unui element, de exemplu `href` de la `<link>` sau `data-index` de la butoane.
- `textContent`: textul dintr-un element, fără HTML.
- `insertBefore(nou, element)`, `parentNode` și `nextSibling`: inserează un element înaintea altuia, în același părinte. Cu `nextSibling` (elementul care urmează), paragraful ajunge imediat după tabel.
- `data-index`: un atribut pe care l-am inventat (atributele care încep cu `data-` sunt permise), în care fiecare buton din tabel ține minte poziția rândului său.
- `fetch(...).then(...).catch(...)`: la laborator am folosit `await`. Aici, `.then` rulează când a sosit răspunsul, iar `.catch` rulează dacă apare o eroare.
- `eveniment.preventDefault()`: oprește comportamentul obișnuit al formularului, adică reîncărcarea paginii la trimitere.
- `isNaN(x)`: verifică dacă valoarea nu este un număr.
- `erori.join(" ")`: unește toate mesajele de eroare din tablou într-un singur text.
- `formular.reset()`: golește toate câmpurile formularului.

---

## Declarație privind utilizarea instrumentelor AI

Am folosit **Claude (Anthropic)** pentru:
- logo
- documentare rapidă
- erori de sintaxă


Am făcut singură: modelarea codului, alegerea subiectelor, a culorilor și a aspectului paginilor, fotografiile proprii, textul „Despre site”, recenzia și nota filmului, planul călătoriei și categoriile din buget. Am încărcat singură toate fișierele pe GitHub și am testat site-ul cu Live Server și pe GitHub Pages.

Copyright FSA gr. 1343 2026–2027 – Iliescu Daria
