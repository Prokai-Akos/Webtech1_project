/* ==========================================================
   tortenet.js – a Történet oldal szkriptje
   - az idővonal elemeinek animált megjelenítése
   - a csaták harmonika (accordion) működése
   ========================================================== */

$(function () {

  // ---------- Idővonal animáció ----------
  function idovonalLejatszasa() {
    var $elemek = $("#idovonal li");   // kiválasztás azonosító + tag név alapján

    // kiinduló állapot: átlátszó és kicsit balra tolt elemek
    $elemek.stop(true, true).css({ opacity: 0, left: "-40px" });

    // egymás után, 250 ms késleltetéssel jelennek meg
    $elemek.each(function (i) {
      $(this).delay(i * 250).animate({ opacity: 1, left: "0px" }, 450);
    });
  }

  $("#idovonal-gomb").on("click", idovonalLejatszasa);

  // az oldal betöltésekor is lefut egyszer
  idovonalLejatszasa();

  // ---------- Csaták: harmonika ----------
  $(".csata-cim").on("click", function () {   // kiválasztás osztály alapján
    var $csata = $(this).parent();
    var $tartalom = $(this).next(".csata-tartalom");
    var nyitva = $csata.hasClass("nyitott");

    // a többi nyitott csata bezárása
    $(".csata.nyitott").not($csata)
      .removeClass("nyitott")
      .children(".csata-tartalom").slideUp(300);

    // a kattintott csata nyitása vagy zárása
    $csata.toggleClass("nyitott", !nyitva);
    $tartalom.slideToggle(300);
  });

  // az első csata alapból nyitva van
  $(".csata").first().addClass("nyitott").children(".csata-tartalom").show();
});