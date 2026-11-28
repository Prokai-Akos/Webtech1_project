/* ==========================================================
   urlap.js – a Kapcsolat oldal űrlapjának ellenőrzése
   - minden mezőnél saját hibaüzenet és piros keret
   - ellenőrzés beküldéskor és a mező elhagyásakor is
   - karakterszámláló az üzenethez
   - sikeres beküldés után összesítő létrehozása
   ========================================================== */

$(function () {
  var $urlap = $("#kapcsolat-urlap");
  var MAX_KARAKTER = 500;

  // ---------- Segédfüggvények a hibák megjelenítéséhez ----------

  // Hibát jelez egy mezőn: piros keret + hibaüzenet közvetlenül a mező után
  function hibaMutat($mezo, uzenet) {
    hibaTorol($mezo);
    $mezo.removeClass("helyes").addClass("hibas");
    $("<span>", { "class": "hiba-uzenet", text: uzenet }).insertAfter($mezo);
  }

  // Eltávolítja a hibát, és helyesnek jelöli a mezőt
  function hibaTorol($mezo) {
    $mezo.removeClass("hibas");
    $mezo.next(".hiba-uzenet").remove();
  }

  function helyesJelol($mezo) {
    hibaTorol($mezo);
    $mezo.addClass("helyes");
  }

  // ---------- Az egyes mezők ellenőrzése ----------
  // Mindegyik függvény igazat ad vissza, ha a mező helyes,
  // egyébként hibaüzenetet ír ki, és hamisat ad vissza.

  function ellenorizNev() {
    var $mezo = $("#nev");
    var ertek = $.trim($mezo.val());
    var mintaNev = /^[A-Za-zÁÉÍÓÖŐÚÜŰáéíóöőúüű.\- ]+$/;

    if (ertek === "") {
      hibaMutat($mezo, "A név megadása kötelező.");
      return false;
    }
    if (ertek.length < 3) {
      hibaMutat($mezo, "A név legalább 3 karakter hosszú legyen.");
      return false;
    }
    if (!mintaNev.test(ertek)) {
      hibaMutat($mezo, "A név csak betűket, szóközt, pontot és kötőjelet tartalmazhat.");
      return false;
    }
    if (ertek.indexOf(" ") === -1) {
      hibaMutat($mezo, "Adja meg a teljes nevét (vezeték- és keresztnév).");
      return false;
    }
    helyesJelol($mezo);
    return true;
  }

  function ellenorizEmail() {
    var $mezo = $("#email");
    var ertek = $.trim($mezo.val());
    var mintaEmail = /^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/;

    if (ertek === "") {
      hibaMutat($mezo, "Az e-mail cím megadása kötelező.");
      return false;
    }
    if (!mintaEmail.test(ertek)) {
      hibaMutat($mezo, "Érvénytelen e-mail cím (helyes formátum: nev@domain.hu).");
      return false;
    }
    helyesJelol($mezo);
    return true;
  }

  function ellenorizSzuletes() {
    var $mezo = $("#szuletes");
    var ertek = $mezo.val();   // "ÉÉÉÉ-HH-NN" formátumú szöveg, vagy üres

    if (ertek === "") {
      hibaMutat($mezo, "Adja meg a születési dátumát.");
      return false;
    }

    var datum = new Date(ertek);
    var ma = new Date();
    if (datum > ma) {
      hibaMutat($mezo, "A születési dátum nem lehet a jövőben.");
      return false;
    }

    // életkor számítása években
    var kor = ma.getFullYear() - datum.getFullYear();
    var voltSzuletesnap = (ma.getMonth() > datum.getMonth()) ||
      (ma.getMonth() === datum.getMonth() && ma.getDate() >= datum.getDate());
    if (!voltSzuletesnap) {
      kor--;
    }

    if (kor < 12) {
      hibaMutat($mezo, "Az űrlapot legalább 12 éves felhasználók tölthetik ki.");
      return false;
    }
    if (kor > 120) {
      hibaMutat($mezo, "Kérjük, ellenőrizze az évszámot.");
      return false;
    }
    helyesJelol($mezo);
    return true;
  }

  function ellenorizNemzet() {
    var $csoport = $("#mezo-nemzet .valasztas-csoport");
    if ($("input[name='nemzet']:checked").length === 0) {
      hibaMutat($csoport, "Válasszon egy országot.");
      return false;
    }
    hibaTorol($csoport);
    return true;
  }

  function ellenorizTemak() {
    var $csoport = $("#mezo-temak .valasztas-csoport");
    if ($("input[name='temak']:checked").length === 0) {
      hibaMutat($csoport, "Legalább egy témát jelöljön be.");
      return false;
    }
    hibaTorol($csoport);
    return true;
  }

  function ellenorizSzin() {
    var $mezo = $("#szin");
    var hex = $mezo.val();   // pl. "#556b2f"

    // a szín világosságának kiszámítása (0 = fekete, 1 = fehér)
    var r = parseInt(hex.substr(1, 2), 16);
    var g = parseInt(hex.substr(3, 2), 16);
    var b = parseInt(hex.substr(5, 2), 16);
    var vilagossag = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

    if (vilagossag > 0.8) {
      hibaMutat($mezo.next(".halvany"), "Ez a szín túl világos, a fehér háttéren nem látszana. Válasszon sötétebbet.");
      $mezo.addClass("hibas");
      return false;
    }
    hibaTorol($mezo.next(".halvany"));
    $mezo.removeClass("hibas");
    return true;
  }

  function ellenorizTargy() {
    var $mezo = $("#targy");
    var ertek = $.trim($mezo.val());
    if (ertek.length > 60) {
      hibaMutat($mezo, "A tárgy legfeljebb 60 karakter lehet.");
      return false;
    }
    hibaTorol($mezo);
    return true;
  }

  function ellenorizUzenet() {
    var $mezo = $("#uzenet");
    var hossz = $.trim($mezo.val()).length;

    if (hossz === 0) {
      hibaMutat($mezo, "Az üzenet nem lehet üres.");
      return false;
    }
    if (hossz < 20) {
      hibaMutat($mezo, "Az üzenet túl rövid: legalább 20 karakter szükséges (most " + hossz + ").");
      return false;
    }
    if (hossz > MAX_KARAKTER) {
      hibaMutat($mezo, "Az üzenet legfeljebb " + MAX_KARAKTER + " karakter lehet.");
      return false;
    }
    helyesJelol($mezo);
    return true;
  }

  function ellenorizElfogad() {
    var $cimke = $("#mezo-elfogad .sor-cimke");
    if (!$("#elfogad").is(":checked")) {
      hibaMutat($cimke, "Az adatkezelési feltételek elfogadása kötelező.");
      return false;
    }
    hibaTorol($cimke);
    return true;
  }

  // ---------- Élő ellenőrzés: a mező elhagyásakor / módosításakor ----------
  $("#nev").on("blur", ellenorizNev);
  $("#email").on("blur", ellenorizEmail);
  $("#szuletes").on("change blur", ellenorizSzuletes);
  $("input[name='nemzet']").on("change", ellenorizNemzet);
  $("input[name='temak']").on("change", ellenorizTemak);
  $("#szin").on("input change", ellenorizSzin);
  $("#targy").on("blur", ellenorizTargy);
  $("#uzenet").on("blur", ellenorizUzenet);
  $("#elfogad").on("change", ellenorizElfogad);

  // ---------- Karakterszámláló ----------
  $("#uzenet").on("input", function () {
    var hossz = $(this).val().length;
    var $szamlalo = $("#karakter-szamlalo");
    $szamlalo.text(hossz + " / " + MAX_KARAKTER + " karakter");

    // a határ közelében, illetve felette más színnel jelenik meg
    if (hossz > MAX_KARAKTER) {
      $szamlalo.css("color", "#c0392b");
    } else if (hossz > MAX_KARAKTER * 0.9) {
      $szamlalo.css("color", "#b06d00");
    } else {
      $szamlalo.css("color", "");
    }
  });

  // ---------- Beküldés ----------
  $urlap.on("submit", function (esemeny) {
    esemeny.preventDefault();   // az oldal ne töltődjön újra

    // az összes ellenőrzés lefut (nem állunk meg az első hibánál)
    var eredmenyek = [
      ellenorizNev(),
      ellenorizEmail(),
      ellenorizSzuletes(),
      ellenorizNemzet(),
      ellenorizTemak(),
      ellenorizSzin(),
      ellenorizTargy(),
      ellenorizUzenet(),
      ellenorizElfogad()
    ];
    var hibakSzama = $.grep(eredmenyek, function (ok) { return !ok; }).length;

    var $osszesito = $("#hiba-osszesito");

    if (hibakSzama > 0) {
      // hibaösszesítő felépítése a megjelenített hibaüzenetekből
      var $lista = $("<ul>");
      $urlap.find(".hiba-uzenet").each(function () {
        $("<li>", { text: $(this).text() }).appendTo($lista);
      });

      $osszesito.empty()
        .append($("<strong>", { text: "Az űrlap " + hibakSzama + " hibát tartalmaz:" }))
        .append($lista)
        .hide()
        .slideDown(300);

      // animált görgetés az összesítőhöz, majd az első hibás mező fókuszt kap
      $("html, body").animate({ scrollTop: $osszesito.offset().top - 20 }, 400, function () {
        $urlap.find(".hibas").first().find("input").addBack("input, textarea").first().focus();
      });
      return;
    }

    // ---- Sikeres beküldés ----
    $osszesito.slideUp(200);
    osszesitoKeszitese();
    $urlap.slideUp(400, function () {
      $("#koszono").fadeIn(400);
    });
  });

  // ---------- Összesítő létrehozása új HTML elemekből ----------
  function osszesitoKeszitese() {
    var temak = $("input[name='temak']:checked").map(function () {
      return $(this).val();
    }).get().join(", ");

    var szin = $("#szin").val();
    var datum = $("#szuletes").val().replace(/-/g, ". ") + ".";

    var adatok = [
      ["Név", $.trim($("#nev").val())],
      ["E-mail", $.trim($("#email").val())],
      ["Születési dátum", datum],
      ["Ország", $("input[name='nemzet']:checked").val()],
      ["Témák", temak],
      ["Tárgy", $.trim($("#targy").val()) || "(nincs megadva)"],
      ["Üzenet", $.trim($("#uzenet").val())]
    ];

    var $doboz = $("<div>", { "class": "uzenet-doboz siker-doboz" });
    $doboz.css("border-color", szin);   // a választott szín a keretre kerül

    $("<h2>", { text: "Köszönjük az üzenetét!", css: { marginTop: 0 } }).appendTo($doboz);
    $("<p>", { text: "Az alábbi adatokat rögzítettük:" }).appendTo($doboz);

    var $dl = $("<dl>");
    $.each(adatok, function (i, sor) {
      $("<dt>", { text: sor[0] }).appendTo($dl);
      $("<dd>", { text: sor[1] }).appendTo($dl);
    });

    // a színhez egy kis színminta is tartozik
    $("<dt>", { text: "Terepszín" }).appendTo($dl);
    $("<dd>")
      .append($("<span>", { "class": "szinminta", css: { backgroundColor: szin } }))
      .append(document.createTextNode(szin))
      .appendTo($dl);

    $doboz.append($dl);

    $("<button>", { "class": "gomb", type: "button", text: "Új üzenet írása" })
      .on("click", ujUzenet)
      .appendTo($doboz);

    $("#koszono").empty().append($doboz);
  }

  // az űrlap visszaállítása új üzenethez
  function ujUzenet() {
    $("#koszono").fadeOut(300, function () {
      $urlap.trigger("reset").slideDown(400);
    });
  }

  // ---------- Törlés gomb ----------
  $urlap.on("reset", function () {
    $urlap.find(".hiba-uzenet").remove();
    $urlap.find(".hibas, .helyes").removeClass("hibas helyes");
    $("#hiba-osszesito").slideUp(200);
    $("#karakter-szamlalo").text("0 / " + MAX_KARAKTER + " karakter").css("color", "");
  });
});