/* ==========================================================
   tablazat.js – az Összehasonlítás oldal szkriptje
   - rendezés oszlopfejlécre kattintva
   - keresés (sorok szűrése)
   - sor kijelölése kattintással
   - legnagyobb értékek kiemelése
   - átlagok számítása a láblécbe
   ========================================================== */

$(function () {
  var $tabla = $("#adat-tablazat");
  var $tbody = $tabla.find("tbody");
  var rendezettOszlop = -1;
  var novekvo = true;

  // A cella szövegéből számot készít ("44,8" -> 44.8)
  function szamma(szoveg) {
    return parseFloat(szoveg.replace(/\s/g, "").replace(",", "."));
  }

  // ---------- Rendezés ----------
  $tabla.find("th.rendezheto").on("click", function () {
    var oszlop = $(this).index();
    var tipus = $(this).data("tipus");

    // ugyanarra az oszlopra kattintva megfordul az irány
    novekvo = (oszlop === rendezettOszlop) ? !novekvo : true;
    rendezettOszlop = oszlop;

    var sorok = $tbody.find("tr").get();   // a sorok tömbként

    sorok.sort(function (a, b) {
      var x = $(a).children("td").eq(oszlop).text();
      var y = $(b).children("td").eq(oszlop).text();
      var eredmeny;
      if (tipus === "szam") {
        eredmeny = szamma(x) - szamma(y);
      } else {
        eredmeny = x.localeCompare(y, "hu");
      }
      return novekvo ? eredmeny : -eredmeny;
    });

    // a rendezett sorokat visszafűzzük a tbody-ba
    $.each(sorok, function (i, sor) {
      $tbody.append(sor);
    });

    // a nyíl jelzi a rendezés irányát
    $tabla.find("th .nyil").text("");
    $(this).find(".nyil").text(novekvo ? "▲" : "▼");

    // rövid animáció, hogy látszódjon a változás
    $tbody.hide().fadeIn(300);
  });

  // ---------- Keresés ----------
  $("#kereso").on("input", function () {
    var kifejezes = $(this).val().toLowerCase().trim();
    var talalat = 0;

    $tbody.find("tr").each(function () {
      var nev = $(this).children("td").eq(0).text().toLowerCase();
      var orszag = $(this).children("td").eq(1).text().toLowerCase();
      var egyezik = nev.indexOf(kifejezes) > -1 || orszag.indexOf(kifejezes) > -1;
      $(this).toggle(egyezik);
      if (egyezik) {
        talalat++;
      }
    });

    $("#nincs-talalat").toggle(talalat === 0);
    szamolAtlagok();
  });

  // ---------- Sor kijelölése ----------
  $tbody.on("click", "tr", function () {
    $(this).toggleClass("kijelolt");
  });

  // ---------- Legnagyobb értékek kiemelése ----------
  $("#legjobb-gomb").on("click", function () {
    $tbody.find("td").removeClass("legjobb");

    // a 3. oszloptól (tömeg) az utolsóig, a hadrendbe állás évét kihagyjuk
    for (var oszlop = 3; oszlop <= 7; oszlop++) {
      var max = -Infinity;
      // a látható sorok adott oszlopbeli cellái (az nth-child 1-től számoz)
      var $cellak = $tbody.find("tr:visible > td:nth-child(" + (oszlop + 1) + ")");

      $cellak.each(function () {
        max = Math.max(max, szamma($(this).text()));
      });
      $cellak.filter(function () {
        return szamma($(this).text()) === max;
      }).addClass("legjobb");
    }
  });

  // ---------- Kijelölések törlése ----------
  $("#torles-gomb").on("click", function () {
    $tbody.find("tr").removeClass("kijelolt");
    $tbody.find("td").removeClass("legjobb");
    $("#kereso").val("").trigger("input");
  });

  // ---------- Átlagok a láblécben ----------
  function atlag(oszlop) {
    var osszeg = 0;
    var db = 0;
    $tbody.find("tr:visible").each(function () {
      osszeg += szamma($(this).children("td").eq(oszlop).text());
      db++;
    });
    return db ? osszeg / db : 0;
  }

  function szamolAtlagok() {
    $("#atlag-tomeg").text(atlag(3).toFixed(1).replace(".", ","));
    $("#atlag-loveg").text(atlag(4).toFixed(1).replace(".", ","));
    $("#atlag-pancel").text(atlag(5).toFixed(0));
    $("#atlag-sebesseg").text(atlag(6).toFixed(0));

    var osszes = 0;
    $tbody.find("tr:visible").each(function () {
      osszes += szamma($(this).children("td").eq(7).text());
    });
    $("#osszes-gyartas").text("Σ " + osszes);
  }

  szamolAtlagok();
});