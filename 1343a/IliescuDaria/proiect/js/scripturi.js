// scripturi.js - tot codul JavaScript al site-ului (Proiect PAW - Iliescu Daria)
// Fisierul e legat in <head>, imediat dupa <link id="stil">, pe toate paginile.


// ---------- 1. Stilul salvat ----------
// Ruleaza imediat, inainte sa se deseneze pagina, ca sa nu apara intai cu stilul vechi.
var linkStil = document.getElementById("stil");          // elementul <link> din <head>
var stilSalvat = localStorage.getItem("stil");           // ce stil a ales vizitatorul ultima data
if (stilSalvat !== null) {
    linkStil.setAttribute("href", stilSalvat);
}


// Restul codului ruleaza dupa ce s-a incarcat toata pagina (butoanele, imaginile, tabelul).
window.onload = function () {

    // ---------- 2. Butonul care schimba stilul ----------
    var butonStil = document.getElementById("butonStil");
    butonStil.onclick = function () {
        if (linkStil.getAttribute("href") === "css/stil1.css") {
            linkStil.setAttribute("href", "css/stil2.css");
        } else {
            linkStil.setAttribute("href", "css/stil1.css");
        }
        // salvam alegerea, ca toate paginile sa se deschida cu ultimul stil ales
        localStorage.setItem("stil", linkStil.getAttribute("href"));
    };


    // ---------- 3. Butonul care schimba fundalul sectiunii principale ----------
    // Alterneaza intre culoarea 3 din stilul activ si culoarea 3 din cealalta schema.
    var butonFundal = document.getElementById("butonFundal");
    var sectiuneMain = document.getElementById("main");
    butonFundal.onclick = function () {
        if (sectiuneMain.style.backgroundColor === "") {
            // a doua culoare: verde la stil1 (care e mov), mov la stil2 (care e verde)
            if (linkStil.getAttribute("href") === "css/stil1.css") {
                sectiuneMain.style.backgroundColor = "#9BD770";
            } else {
                sectiuneMain.style.backgroundColor = "#C39BD3";
            }
        } else {
            // inapoi la culoarea din fisierul CSS
            sectiuneMain.style.backgroundColor = "";
        }
    };


    // ---------- 4. Fotografiile proprii: alb-negru cat timp cursorul e pe ele ----------
    var fotografii = document.getElementsByClassName("foto-proprie");
    for (var i = 0; i < fotografii.length; i++) {
        fotografii[i].onmouseover = function () {
            this.style.filter = "grayscale(100%)";       // alb-negru
        };
        fotografii[i].onmouseout = function () {
            this.style.filter = "";                      // inapoi color
        };
    }


    // ---------- 5. Paragrafele din jurul tabelului (doar pe pagina2) ----------
    // Evenimentul ales: click pe titlul "Calatoria mea perfecta: 21 de zile".
    var titluCalatorie = document.getElementById("titluCalatorie");
    var tabelCalatorie = document.getElementById("tabelCalatorie");
    if (titluCalatorie !== null && tabelCalatorie !== null) {
        var paragrafeAdaugate = false;                   // tine minte daca le-am adaugat deja
        titluCalatorie.onclick = function () {
            if (paragrafeAdaugate) {
                return;                                  // a doua oara nu mai adaugam nimic
            }

            var inainte = document.createElement("p");
            inainte.textContent = "Paragraf adăugat cu JS înaintea tabelului – Iliescu Daria";
            // insertBefore pune paragraful imediat inaintea tabelului
            tabelCalatorie.parentNode.insertBefore(inainte, tabelCalatorie);

            var dupa = document.createElement("p");
            dupa.textContent = "Paragraf adăugat cu JS după tabel – Iliescu Daria";
            // il punem inaintea elementului de dupa tabel, adica imediat dupa tabel
            tabelCalatorie.parentNode.insertBefore(dupa, tabelCalatorie.nextSibling);

            paragrafeAdaugate = true;
        };
    }


    // ---------- 6. Aplicatia cu bugetul calatoriei (doar pe pagina3) ----------
    var formAutentificare = document.getElementById("formAutentificare");
    if (formAutentificare !== null) {
        pornesteAplicatia();
    }
};


// Tot codul aplicatiei de pe pagina3, intr-o singura functie.
function pornesteAplicatia() {
    var CHEIE_DATE = "proiect_iliescu-daria";                    // cheia ceruta in fisa
    var CHEIE_UTILIZATORI = "proiect_iliescu-daria_utilizatori"; // aici tinem conturile
    var cheltuieli = [];       // tabloul cu toate cheltuielile
    var indexModificat = -1;   // -1 inseamna adaugare; altfel, pozitia cheltuielii modificate

    var mesajAutentificare = document.getElementById("mesajAutentificare");
    var gestiune = document.getElementById("gestiune");
    var mesajDate = document.getElementById("mesajDate");
    var mesajeFormular = document.getElementById("mesajeFormular");


    // --- mesajele din pagina (nu alert): verde pentru succes, rosu pentru eroare ---
    function afiseazaMesaj(element, text, eSucces) {
        element.textContent = text;
        if (eSucces) {
            element.className = "mesaj succes";
        } else {
            element.className = "mesaj eroare";
        }
    }


    // --- autentificarea ---
    // conturile sunt un obiect de forma { "nume": "parola", ... }, salvat ca text in Local Storage
    function citesteUtilizatori() {
        var text = localStorage.getItem(CHEIE_UTILIZATORI);
        if (text === null) {
            return {};
        }
        return JSON.parse(text);
    }

    document.getElementById("butonInregistrare").onclick = function () {
        var nume = document.getElementById("nume").value.trim();
        var parola = document.getElementById("parola").value;
        if (nume === "" || parola.trim() === "") {
            afiseazaMesaj(mesajAutentificare, "Ne pare rău, completează numele și parola.", false);
            return;
        }
        var utilizatori = citesteUtilizatori();
        if (utilizatori[nume] !== undefined) {
            afiseazaMesaj(mesajAutentificare, "Ne pare rău, există deja un cont cu acest nume.", false);
            return;
        }
        utilizatori[nume] = parola;
        localStorage.setItem(CHEIE_UTILIZATORI, JSON.stringify(utilizatori));
        afiseazaMesaj(mesajAutentificare, "Contul a fost creat. Acum te poți autentifica.", true);
    };

    document.getElementById("butonAutentificare").onclick = function () {
        var nume = document.getElementById("nume").value.trim();
        var parola = document.getElementById("parola").value;
        var utilizatori = citesteUtilizatori();
        if (utilizatori[nume] !== undefined && utilizatori[nume] === parola) {
            afiseazaMesaj(mesajAutentificare, "Bun venit, " + nume + "!", true);
            gestiune.style.display = "block";       // abia acum se vede partea cu datele
        } else {
            afiseazaMesaj(mesajAutentificare, "Ne pare rău, numele sau parola nu sunt corecte.", false);
            gestiune.style.display = "none";
        }
    };


    // --- datele: Local Storage si date.json ---
    function salveaza() {
        localStorage.setItem(CHEIE_DATE, JSON.stringify(cheltuieli));
    }

    function incarcaDeLaServer() {
        fetch("date/date.json")
            .then(function (raspuns) {
                return raspuns.json();             // transforma textul JSON in tablou
            })
            .then(function (date) {
                cheltuieli = date;
                salveaza();
                deseneazaTabel();
                afiseazaMesaj(mesajDate, "Datele au fost încărcate din date.json.", true);
            })
            .catch(function () {
                afiseazaMesaj(mesajDate, "Ne pare rău, datele nu s-au putut încărca. Deschide pagina cu Live Server.", false);
            });
    }

    // la deschiderea paginii: daca avem date salvate, le folosim; altfel (prima deschidere) le luam din date.json
    var dateSalvate = localStorage.getItem(CHEIE_DATE);
    if (dateSalvate !== null) {
        cheltuieli = JSON.parse(dateSalvate);
        deseneazaTabel();
    } else {
        incarcaDeLaServer();
    }

    document.getElementById("butonReincarca").onclick = function () {
        golesteFormular();
        incarcaDeLaServer();
    };


    // --- tabelul: se redeseneaza de fiecare data din tablou ---
    function adaugaCelula(rand, text) {
        var celula = document.createElement("td");
        celula.textContent = text;
        rand.appendChild(celula);
    }

    function deseneazaTabel() {
        var corp = document.getElementById("corpTabel");
        corp.innerHTML = "";                        // stergem randurile vechi
        var total = 0;

        for (var i = 0; i < cheltuieli.length; i++) {
            var c = cheltuieli[i];
            var rand = document.createElement("tr");
            adaugaCelula(rand, c.categorie);
            adaugaCelula(rand, c.descriere);
            adaugaCelula(rand, c.pret);
            adaugaCelula(rand, c.cantitate);
            adaugaCelula(rand, c.pret * c.cantitate);
            total = total + c.pret * c.cantitate;

            // ultima celula: butoanele; fiecare tine minte pozitia randului in data-index
            var celulaActiuni = document.createElement("td");
            var butonModifica = document.createElement("button");
            butonModifica.textContent = "Modifică";
            butonModifica.setAttribute("data-index", i);
            butonModifica.onclick = function () {
                modifica(Number(this.getAttribute("data-index")));
            };
            var butonSterge = document.createElement("button");
            butonSterge.textContent = "Șterge";
            butonSterge.setAttribute("data-index", i);
            butonSterge.onclick = function () {
                sterge(Number(this.getAttribute("data-index")));
            };
            celulaActiuni.appendChild(butonModifica);
            celulaActiuni.appendChild(butonSterge);
            rand.appendChild(celulaActiuni);

            corp.appendChild(rand);
        }

        document.getElementById("totalBuget").textContent = "Total buget: " + total + " lei";
    }


    // --- modificarea si stergerea ---
    function modifica(index) {
        var c = cheltuieli[index];
        // completam formularul cu datele cheltuielii
        document.getElementById("categorie").value = c.categorie;
        document.getElementById("descriere").value = c.descriere;
        document.getElementById("pret").value = c.pret;
        document.getElementById("cantitate").value = c.cantitate;
        indexModificat = index;
        document.getElementById("titluFormular").textContent = "Modifică cheltuiala";
        document.getElementById("butonSalveaza").textContent = "Salvează modificarea";
        mesajeFormular.textContent = "";
    }

    function sterge(index) {
        if (confirm("Sigur ștergi „" + cheltuieli[index].descriere + "”?")) {
            cheltuieli.splice(index, 1);           // scoate elementul din tablou
            golesteFormular();
            salveaza();
            deseneazaTabel();
        }
    }

    function golesteFormular() {
        document.getElementById("formCheltuiala").reset();
        indexModificat = -1;
        document.getElementById("titluFormular").textContent = "Adaugă o cheltuială";
        document.getElementById("butonSalveaza").textContent = "Adaugă";
        mesajeFormular.textContent = "";
    }

    document.getElementById("butonRenunta").onclick = golesteFormular;


    // --- adaugarea / salvarea modificarii, cu validare ---
    document.getElementById("formCheltuiala").onsubmit = function (eveniment) {
        eveniment.preventDefault();                 // formularul nu mai reincarca pagina

        var categorie = document.getElementById("categorie").value.trim();
        var descriere = document.getElementById("descriere").value.trim();
        var pretText = document.getElementById("pret").value.trim();
        var cantitateText = document.getElementById("cantitate").value.trim();
        var pret = Number(pretText);
        var cantitate = Number(cantitateText);

        var erori = [];
        if (categorie === "") {
            erori.push("Categoria nu poate fi goală.");
        }
        if (descriere === "") {
            erori.push("Descrierea nu poate fi goală.");
        }
        if (pretText === "" || isNaN(pret) || pret < 0) {
            erori.push("Prețul trebuie să fie un număr mai mare sau egal cu 0.");
        }
        // regula variantei V4: cantitatea este un numar intreg intre 1 si 99
        if (cantitateText === "" || !Number.isInteger(cantitate) || cantitate < 1 || cantitate > 99) {
            erori.push("Cantitatea trebuie să fie un număr întreg între 1 și 99.");
        }

        if (erori.length > 0) {
            // afisam erorile langa formular si NU salvam nimic
            afiseazaMesaj(mesajeFormular, erori.join(" "), false);
            return;
        }

        var cheltuiala = { categorie: categorie, descriere: descriere, pret: pret, cantitate: cantitate };
        if (indexModificat === -1) {
            cheltuieli.push(cheltuiala);            // adaugare
        } else {
            cheltuieli[indexModificat] = cheltuiala; // modificare
        }

        salveaza();
        deseneazaTabel();
        golesteFormular();
        afiseazaMesaj(mesajeFormular, "Cheltuiala a fost salvată.", true);
    };
}
