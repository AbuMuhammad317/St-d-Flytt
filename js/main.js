/* Städ & Flytt — liten, beroendefri klientskript.
   Hanterar mobilmeny och kontaktformulärets validering. */
(function () {
  "use strict";

  // Mobilmeny
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Kontaktformulär: honeypot + enkel validering.
  var form = document.getElementById("contact-form");
  if (form) {
    var status = document.getElementById("form-status");

    form.addEventListener("submit", function (event) {
      // Honeypot: fältet är osynligt för människor — ifyllt betyder bot.
      var honeypot = form.querySelector('input[name="company"]');
      if (honeypot && honeypot.value !== "") {
        event.preventDefault();
        return;
      }

      if (!form.checkValidity()) {
        event.preventDefault();
        form.reportValidity();
        if (status) {
          status.textContent =
            "Kontrollera att alla obligatoriska fält är korrekt ifyllda.";
          status.className = "form-status error";
        }
        return;
      }

      // Utan backend-endpoint (data-endpoint saknas) visar vi en
      // bekräftelse och öppnar e-postklienten som reserv.
      if (!form.getAttribute("action") || form.getAttribute("action") === "#") {
        event.preventDefault();
        var name = encodeURIComponent(form.elements.name.value);
        var message = encodeURIComponent(form.elements.message.value);
        var subject = encodeURIComponent("Offertförfrågan från " + decodeURIComponent(name));
        window.location.href =
          "mailto:info@stadflytt.se?subject=" + subject + "&body=" + message;
        if (status) {
          status.textContent =
            "Tack! Din e-postklient öppnas — skicka meddelandet för att slutföra.";
          status.className = "form-status success";
        }
      }
    });
  }
})();
