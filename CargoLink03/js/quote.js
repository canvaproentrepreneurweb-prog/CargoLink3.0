(function () {
  var form = document.getElementById("quoteForm");
  var successBox = document.getElementById("quoteSuccess");

  if (!form || !successBox) return;

  function currentLang() {
    return window.CARGOLINK_LANG === "fr" ? "fr" : "en";
  }

  function text(key) {
    var dict = {
      en: {
        success_title: "Quote request received",
        success_body: "Reference:",
        success_note: "Our team will contact you shortly.",
        success_wa: "For faster response, continue on WhatsApp.",
        success_wa_cta: "Open WhatsApp",
        required: "Please complete all required fields.",
        invalid: "Please provide valid numeric values for dimensions and weight."
      },
      fr: {
        success_title: "Demande de devis enregistree",
        success_body: "Reference :",
        success_note: "Notre equipe vous contactera rapidement.",
        success_wa: "Pour une reponse plus rapide, continuez sur WhatsApp.",
        success_wa_cta: "Ouvrir WhatsApp",
        required: "Veuillez remplir tous les champs obligatoires.",
        invalid: "Veuillez entrer des valeurs numeriques valides pour poids et dimensions."
      }
    };
    return dict[currentLang()][key];
  }

  function makeRef() {
    var d = new Date();
    var stamp = [
      d.getFullYear(),
      String(d.getMonth() + 1).padStart(2, "0"),
      String(d.getDate()).padStart(2, "0")
    ].join("");
    var rnd = Math.floor(1000 + Math.random() * 9000);
    return "CLQ-" + stamp + "-" + rnd;
  }

  function getVal(id) {
    var el = document.getElementById(id);
    return el ? String(el.value || "").trim() : "";
  }

  function validPositiveNumber(id) {
    var n = Number(getVal(id));
    return Number.isFinite(n) && n > 0;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    if (!validPositiveNumber("weightField") || !validPositiveNumber("heightField") || !validPositiveNumber("widthField") || !validPositiveNumber("lengthField")) {
      alert(text("invalid"));
      return;
    }

    var quoteRef = makeRef();
    var payload = {
      quoteRef: quoteRef,
      createdAt: new Date().toISOString(),
      name: getVal("quoteName"),
      email: getVal("quoteEmail"),
      phone: getVal("quotePhone"),
      freightType: getVal("freightType"),
      cityDeparture: getVal("cityDeparture"),
      cityDelivery: getVal("cityDelivery"),
      incoterms: getVal("incotermsField"),
      weight: getVal("weightField"),
      height: getVal("heightField"),
      width: getVal("widthField"),
      length: getVal("lengthField"),
      express: (function(){ var el=form.querySelector('input[name="express"]'); return !!(el && el.checked); })(),
      insurance: (function(){ var el=form.querySelector('input[name="insurance"]'); return !!(el && el.checked); })(),
      packaging: (function(){ var el=form.querySelector('input[name="packaging"]'); return !!(el && el.checked); })()
    };

    try {
      var list = JSON.parse(localStorage.getItem("cargolink_quotes") || "[]");
      list.unshift(payload);
      localStorage.setItem("cargolink_quotes", JSON.stringify(list.slice(0, 100)));
    } catch (e) {
      // Keep UI flow even if storage is unavailable.
    }

    var waMessage = currentLang() === "fr"
      ? "Bonjour, voici ma demande de devis " + quoteRef + " (" + payload.freightType + ", " + payload.cityDeparture + " -> " + payload.cityDelivery + ")."
      : "Hello, this is my quote request " + quoteRef + " (" + payload.freightType + ", " + payload.cityDeparture + " -> " + payload.cityDelivery + ").";

    successBox.classList.remove("hidden");
    successBox.innerHTML =
      '<h3>' + text("success_title") + '</h3>' +
      '<p><strong>' + text("success_body") + '</strong> ' + quoteRef + '</p>' +
      '<p>' + text("success_note") + '</p>' +
      '<p>' + text("success_wa") + '</p>' +
      '<a class="btn" target="_blank" rel="noopener noreferrer" href="https://wa.me/15037537845?text=' + encodeURIComponent(waMessage) + '">' + text("success_wa_cta") + '</a>';

    form.classList.add("submitted");
    form.reset();
    window.scrollTo({ top: successBox.offsetTop - 110, behavior: "smooth" });
  });
})();


