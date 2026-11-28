/* ==========================================================
   tankok.js – a Tankok oldal szkriptje
   - a kártyák létrehozása egy adattömbből (új HTML elemek)
   - szűrés ország szerint animációval
   - részletek lenyitása / felcsukása
   ========================================================== */

// A harckocsik adatai. Az értékek kerekítettek, a forrás a Wikipédia.
var tankok = [
  {
    nev: "Panzer IV", orszag: "nemet", orszagNev: "Németország", kep: "panzer4.jpg",
    tipus: "közepes harckocsi", tomeg: "25 t", loveg: "75 mm KwK 40", pancel: "80 mm",
    sebesseg: "38 km/h", gyartas: "kb. 8 500 db",
    leiras: "A német páncélos erők „igáslova”: a háború teljes ideje alatt gyártották és folyamatosan korszerűsítették."
  },
  {
    nev: "Panther", orszag: "nemet", orszagNev: "Németország", kep: "panther.jpg",
    tipus: "közepes harckocsi", tomeg: "44,8 t", loveg: "75 mm KwK 42", pancel: "80 mm (döntött)",
    sebesseg: "46 km/h", gyartas: "kb. 6 000 db",
    leiras: "A T-34-esre adott német válasz. Döntött páncélzata és nagy pontosságú lövege miatt veszélyes ellenfél volt."
  },
  {
    nev: "Tiger I", orszag: "nemet", orszagNev: "Németország", kep: "tiger1.jpg",
    tipus: "nehéz harckocsi", tomeg: "57 t", loveg: "88 mm KwK 36", pancel: "100 mm",
    sebesseg: "38 km/h", gyartas: "1 347 db",
    leiras: "Erős páncélja és nagy hatótávolságú lövege miatt rettegett jármű, de drága és nehezen javítható volt."
  },
  {
    nev: "T-34", orszag: "szovjet", orszagNev: "Szovjetunió", kep: "t34.jpg",
    tipus: "közepes harckocsi", tomeg: "26,5 t", loveg: "76,2 mm F-34", pancel: "45 mm (döntött)",
    sebesseg: "53 km/h", gyartas: "kb. 35 000 db (76 mm-es változat)",
    leiras: "Egyszerű, olcsó és megbízható tank. Széles lánctalpai miatt sárban és hóban is jól mozgott."
  },
  {
    nev: "IS-2", orszag: "szovjet", orszagNev: "Szovjetunió", kep: "is2.jpg",
    tipus: "nehéz harckocsi", tomeg: "46 t", loveg: "122 mm D-25T", pancel: "120 mm",
    sebesseg: "37 km/h", gyartas: "kb. 3 850 db",
    leiras: "A háború legnagyobb kaliberű lövegével felszerelt harckocsija, elsősorban áttörésre tervezték."
  },
  {
    nev: "M4 Sherman", orszag: "amerikai", orszagNev: "Egyesült Államok", kep: "sherman.jpg",
    tipus: "közepes harckocsi", tomeg: "30,3 t", loveg: "75 mm M3", pancel: "51 mm (döntött)",
    sebesseg: "40 km/h", gyartas: "kb. 49 000 db",
    leiras: "Tömeggyártásra tervezett, könnyen javítható tank, amelyet a szövetségesek szinte minden fronton használtak."
  },
  {
    nev: "M26 Pershing", orszag: "amerikai", orszagNev: "Egyesült Államok", kep: "pershing.jpg",
    tipus: "nehéz harckocsi", tomeg: "41,9 t", loveg: "90 mm M3", pancel: "102 mm",
    sebesseg: "40 km/h", gyartas: "kb. 2 200 db",
    leiras: "Csak 1945 elején került a frontra, de már egyenrangú ellenfele volt a német nehéz tankoknak."
  },
  {
    nev: "Matilda II", orszag: "brit", orszagNev: "Egyesült Királyság", kep: "matilda.jpg",
    tipus: "gyalogsági harckocsi", tomeg: "25 t", loveg: "40 mm QF 2 font", pancel: "78 mm",
    sebesseg: "24 km/h", gyartas: "kb. 3 000 db",
    leiras: "Lassú, de a háború elején vastag páncélja miatt alig lehetett kilőni. Észak-Afrikában lett híres."
  },
  {
    nev: "Churchill", orszag: "brit", orszagNev: "Egyesült Királyság", kep: "churchill.jpg",
    tipus: "gyalogsági harckocsi", tomeg: "39 t", loveg: "75 mm QF", pancel: "152 mm (Mk VII)",
    sebesseg: "24 km/h", gyartas: "kb. 7 400 db",
    leiras: "Nagyon erős páncélú, lassú tank, amely meredek terepen is jól mozgott. Számos különleges változata készült."
  },
  {
    nev: "40M Turán", orszag: "magyar", orszagNev: "Magyarország", kep: "turan.jpg",
    tipus: "közepes harckocsi", tomeg: "18,2 t", loveg: "40 mm 41M", pancel: "50 mm",
    sebesseg: "47 km/h", gyartas: "kb. 285 db (Turán I)",
    leiras: "A Magyar Királyi Honvédség saját gyártású harckocsija, amely 1944-ben Galíciában és Erdélyben harcolt."
  }
];

$(function () {
  var $lista = $("#tank-lista");   // kiválasztás azonosító alapján

  // ---------- 1. Kártyák létrehozása az adatokból ----------
  $.each(tankok, function (i, tank) {
    // új <article> elem létrehozása jQuery-vel
    var $kartya = $("<article>", { "class": "kartya", "data-orszag": tank.orszag });

    $("<img>", {
      src: "img/tankok/" + tank.kep,
      alt: tank.nev + " harckocsi"
    }).appendTo($kartya);

    var $szoveg = $("<div>", { "class": "kartya-szoveg" });
    $szoveg.append($("<span>", { "class": "cimke", text: tank.orszagNev }));
    $szoveg.append($("<h3>", { text: tank.nev }));
    $szoveg.append($("<p>", { text: tank.leiras }));

    // a részletek listája – ezt is mi építjük fel elemenként
    var $reszletek = $("<div>", { "class": "reszletek" });
    var $ul = $("<ul>");
    $ul.append("<li><strong>Típus:</strong> " + tank.tipus + "</li>");
    $ul.append("<li><strong>Tömeg:</strong> " + tank.tomeg + "</li>");
    $ul.append("<li><strong>Löveg:</strong> " + tank.loveg + "</li>");
    $ul.append("<li><strong>Elülső páncél:</strong> " + tank.pancel + "</li>");
    $ul.append("<li><strong>Sebesség (úton):</strong> " + tank.sebesseg + "</li>");
    $ul.append("<li><strong>Gyártott mennyiség:</strong> " + tank.gyartas + "</li>");
    $reszletek.append($ul).appendTo($szoveg);

    $("<button>", {
      "class": "gomb gomb-masodlagos reszlet-gomb",
      type: "button",
      text: "Részletek"
    }).appendTo($szoveg);

    $kartya.append($szoveg);
    $lista.append($kartya);
  });

  frissitSzamlalo();

  // ---------- 2. Részletek lenyitása ----------
  // Eseménydelegálás: a gombok dinamikusan jöttek létre
  $lista.on("click", ".reszlet-gomb", function () {
    var $gomb = $(this);
    $gomb.siblings(".reszletek").slideToggle(300, function () {
      // az animáció végén a gomb felirata az állapothoz igazodik
      $gomb.text($(this).is(":visible") ? "Bezárás" : "Részletek");
    });
  });

  // ---------- 3. Szűrés ország szerint ----------
  $(".szuro").on("click", function () {   // kiválasztás osztály alapján
    var orszag = $(this).data("orszag");

    $(".szuro").removeClass("kivalasztott");
    $(this).addClass("kivalasztott");

    $lista.children("article").each(function () {   // kiválasztás tag név alapján
      var $k = $(this);
      if (orszag === "mind" || $k.data("orszag") === orszag) {
        $k.fadeIn(300);
      } else {
        $k.fadeOut(300);
      }
    });

    // a fadeOut végét megvárva számoljuk újra a látható kártyákat
    $lista.children("article").promise().done(frissitSzamlalo);
  });

  // a látható kártyák száma
  function frissitSzamlalo() {
    var db = $lista.children("article:visible").length;
    $("#talalatok").text("Megjelenített harckocsik: " + db + " / " + tankok.length);
  }
});