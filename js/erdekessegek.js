 $(function () {
      var erdekessegek = [
        "A T-34-esből a háború alatt több mint 50 000 darab készült, a háború utáni gyártással együtt pedig összesen kb. 84 000.",
        "Az első Tiger I-ek mélygázló felszereléssel készültek, amellyel kb. 4 méter mély vízen is át tudtak kelni.",
        "Az 1943-as kurszki csata minden idők egyik legnagyobb páncélos ütközete volt.",
        "A magyar 40M Turán egy cseh tervezésű harckocsi (Škoda T-21) továbbfejlesztett változata volt.",
        "A Sherman tankokat Sherman tábornokról, az amerikai polgárháború hadvezéréről nevezték el a britek."
      ];
      var aktualis = 0;

      // Meglévő elem tartalmának módosítása
      function mutat(index) {
        $("#tudtad-mondat").text(erdekessegek[index]);
        $("#tudtad-szamlalo").text((index + 1) + " / " + erdekessegek.length);
      }

      mutat(aktualis);

      // Lenyitás / felcsukás animációval
      $("#tudtad-gomb").on("click", function () {
        $("#tudtad-szoveg").slideToggle(400);
        var nyitva = $(this).text() === "Elrejtés";
        $(this).text(nyitva ? "Érdekesség megjelenítése" : "Elrejtés");
      });

      // Következő érdekesség: elhalványul, majd az új szöveggel előtűnik
      $("#kovetkezo-gomb").on("click", function () {
        aktualis = (aktualis + 1) % erdekessegek.length;
        $("#tudtad-mondat").fadeOut(200, function () {
          mutat(aktualis);
          $(this).fadeIn(200);
        });
      });
    });