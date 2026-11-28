/* ==========================================================
   main.js – minden oldalon betöltődő közös szkript
   - aktív menüpont kiemelése
   - mobil menü nyitása / zárása
   - külső linkek megjelölése
   - "vissza a tetejére" gomb létrehozása
   - évszám a láblécbe
   ========================================================== */

$(function () {

  // ---------- Aktív menüpont ----------
  // Az aktuális fájl neve az URL végéről (pl. "tankok.html")
  var fajl = window.location.pathname.split("/").pop() || "index.html";

  // kiválasztás azonosító + tag név alapján: a #fomenu összes <a> eleme
  $("#fomenu a").each(function () {
    if ($(this).attr("href") === fajl) {
      $(this).addClass("aktiv");
    }
  });

  // ---------- Mobil menü ----------
  $("#menu-gomb").on("click", function () {
    $("#fomenu").slideToggle(250);
  });

  // ---------- Külső linkek ----------
  // Sima JavaScript: kiválasztás tag név alapján (getElementsByTagName)
  var linkek = document.getElementsByTagName("a");
  for (var i = 0; i < linkek.length; i++) {
    var cel = linkek[i].getAttribute("href") || "";
    if (cel.indexOf("http") === 0) {
      linkek[i].classList.add("kulso-link");
      linkek[i].setAttribute("target", "_blank");
      linkek[i].setAttribute("rel", "noopener");
    }
  }

  // ---------- "Vissza a tetejére" gomb ----------
  // Új HTML elem létrehozása sima JavaScripttel
  var felGomb = document.createElement("button");
  felGomb.id = "fel-gomb";
  felGomb.type = "button";
  felGomb.title = "Vissza az oldal tetejére";
  felGomb.innerHTML = "&#8593;";   // ↑ nyíl
  document.body.appendChild(felGomb);

  // görgetéskor megjelenik / eltűnik
  $(window).on("scroll", function () {
    if ($(this).scrollTop() > 300) {
      $("#fel-gomb").fadeIn(200);
    } else {
      $("#fel-gomb").fadeOut(200);
    }
  });

  // kattintásra animáltan felgörget
  $("#fel-gomb").on("click", function () {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

  // ---------- Lábléc kiegészítése ----------
  // kiválasztás azonosító alapján (getElementById), új <p> elem hozzáadása
  var lablec = document.getElementById("lablec");
  if (lablec) {
    var ev = document.createElement("p");
    ev.className = "halvany";
    ev.textContent = "© " + new Date().getFullYear() + " – A fényképek a Wikimedia Commonsról származnak, szabad licenc alatt.";
    lablec.appendChild(ev);
  }
});