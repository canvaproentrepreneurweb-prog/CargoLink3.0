(function () {
  var data = window.CARGOLINK_TRACKING_DATA || {};
  var form = document.getElementById("trackingSearchForm");
  var input = document.getElementById("trackingSearchInput");
  var result = document.getElementById("trackingResult");
  var currentTracking = "";

  function esc(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function lang() {
    return window.CARGOLINK_LANG === "fr" ? "fr" : "en";
  }

  function tt(key) {
    var dict = {
      en: {
        no_result: "No result",
        not_found: "was not found. Please check and try again.",
        number: "Tracking number:",
        current_status: "Current status:",
        current_position: "Current location:",
        last_update: "Last update:",
        in_transit_note: "The shipment is currently in transit and should arrive at destination soon.",
        in_progress: "In transit"
      },
      fr: {
        no_result: "Aucun resultat",
        not_found: "est introuvable. Verifiez le numero puis reessayez.",
        number: "Numero:",
        current_status: "Statut actuel :",
        current_position: "Position actuelle :",
        last_update: "Derniere mise a jour :",
        in_transit_note: "Le colis est en cours d'acheminement et devrait bientot arriver a destination.",
        in_progress: "En cours"
      }
    };
    return dict[lang()][key];
  }

  function statusIcon(status) {
    var s = (status || "").toLowerCase();
    if (s.indexOf("transit") !== -1) return "🚚";
    if (s.indexOf("livr") !== -1) return "📦";
    if (s.indexOf("expedi") !== -1 || s.indexOf("depart") !== -1) return "✈️";
    return "✔";
  }

  function renderNotFound(trackingNumber) {
    result.classList.remove("hidden");
    result.innerHTML =
      '<div class="tracking-v2-notfound">' +
      "<strong>" + tt("no_result") + "</strong><br>" +
      "<strong>" + esc(trackingNumber) + "</strong> " + tt("not_found") +
      "</div>";
  }

  function formatStepMeta(step) {
    if (step.done) {
      return esc(step.location) + " · " + esc(step.date);
    }
    return esc(step.date);
  }

  function renderShipment(trackingNumber, shipment) {
    var history = Array.isArray(shipment.history) ? shipment.history : [];
    var lastDoneIndex = -1;

    history.forEach(function (item, index) {
      if (item.done) lastDoneIndex = index;
    });

    if (lastDoneIndex < 0 && history.length) {
      lastDoneIndex = 0;
    }

    var currentStep = history[lastDoneIndex] || {};
    var currentLocation = currentStep.location || shipment.destination || "-";
    var lastUpdate = currentStep.date || "-";

    var stepsHtml = history
      .map(function (item, index) {
        var stateClass = "";
        if (item.done) stateClass = "done";
        if (index === lastDoneIndex) stateClass += " current";

        return (
          '<div class="tracking-v2-step ' + stateClass.trim() + '" style="animation-delay:' + (index * 70) + 'ms">' +
          "<h4>" + esc(item.status) + "</h4>" +
          "<p>" + formatStepMeta(item) + "</p>" +
          "</div>"
        );
      })
      .join("");

    result.classList.remove("hidden");
    result.innerHTML =
      '<div class="tracking-v2-status">' +
      "<p><strong>" + tt("number") + "</strong> " + esc(trackingNumber) + "</p>" +
      "<p><strong>" + tt("current_status") + "</strong></p>" +
      "<h2><span class=\"highlight\">" + esc(shipment.currentStatus || tt("in_progress")) + "</span> " + statusIcon(shipment.currentStatus) + "</h2>" +
      "<p>" + tt("current_position") + " <span class=\"tracking-v2-strong\">" + esc(currentLocation) + "</span></p>" +
      "<p>" + tt("last_update") + " <span class=\"tracking-v2-strong\">" + esc(lastUpdate) + "</span></p>" +
      "</div>" +
      '<div class="tracking-v2-timeline">' + stepsHtml + "</div>" +
      '<div class="tracking-v2-note">' + tt("in_transit_note") + "</div>";
  }

  function search(trackingNumber) {
    var clean = (trackingNumber || "").trim();
    if (!clean) return;

    currentTracking = clean;
    input.value = clean;
    var shipment = data[clean];

    if (!shipment) {
      renderNotFound(clean);
      return;
    }

    renderShipment(clean, shipment);
  }

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      search(input.value);
    });
  }

  var query = new URLSearchParams(window.location.search);
  var initial = query.get("tracking");
  if (initial) {
    search(initial);
  }

  window.CARGOLINK_TRACKING_RERENDER = function () {
    if (currentTracking) search(currentTracking);
  };
})();
