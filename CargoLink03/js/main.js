(function () {
  var menuToggle = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");
  var quickTrackForm = document.getElementById("quickTrackForm");
  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      mainNav.classList.toggle("open");
    });
  }
  var sideMenuToggle = document.getElementById("sideMenuToggle");
  var sideMenu = document.getElementById("sideMenu");
  var sideMenuOverlay = document.getElementById("sideMenuOverlay");
  var sideMenuBack = document.getElementById("sideMenuBack");
  var menuIconImage = document.querySelector("#sideMenuToggle .menu-icon-image");
  if (menuIconImage) {
    menuIconImage.addEventListener("error", function () {
      var btn = document.getElementById("sideMenuToggle");
      if (btn) btn.classList.add("no-image");
    });
  }

  function openSideMenu() {
    if (!sideMenu || !sideMenuOverlay) return;
    sideMenu.classList.add("open");
    sideMenuOverlay.classList.remove("hidden");
    document.body.classList.add("side-menu-open");
    sideMenu.setAttribute("aria-hidden", "false");
    sideMenuOverlay.setAttribute("aria-hidden", "false");
  }

  function closeSideMenu() {
    if (!sideMenu || !sideMenuOverlay) return;
    sideMenu.classList.remove("open");
    sideMenuOverlay.classList.add("hidden");
    document.body.classList.remove("side-menu-open");
    sideMenu.setAttribute("aria-hidden", "true");
    sideMenuOverlay.setAttribute("aria-hidden", "true");
  }

  function updateSideMenuActive() {
    if (!sideMenu) return;
    var currentPath = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var currentHash = location.hash;

    sideMenu.querySelectorAll(".side-menu-link").forEach(function (link) {
      link.classList.remove("active");
      var href = link.getAttribute("href") || "";
      if (href === "#") return;

      if ((href === "tracking.html" && currentPath === "tracking.html") ||
          (href === "contact.html" && currentPath === "contact.html") ||
          (href === "quote.html" && currentPath === "quote.html") ||
          (href === "#how-it-works" && currentHash === "#how-it-works") ||
          (href === "#services" && currentHash === "#services")) {
        link.classList.add("active");
      }
    });
  }

  if (sideMenuToggle && sideMenu && sideMenuOverlay) {
    sideMenuToggle.addEventListener("click", openSideMenu);
    sideMenuOverlay.addEventListener("click", closeSideMenu);
    if (sideMenuBack) sideMenuBack.addEventListener("click", closeSideMenu);

    sideMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        closeSideMenu();
        window.requestAnimationFrame(updateSideMenuActive);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeSideMenu();
    });

    window.addEventListener("hashchange", updateSideMenuActive);
    updateSideMenuActive();
  }

  if (quickTrackForm) {
    quickTrackForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var trackingInput = document.getElementById("trackingInput");
      var value = trackingInput.value.trim();
      if (!value) return;
      window.location.href = "tracking.html?tracking=" + encodeURIComponent(value);
    });
  }

  document.body.classList.add("page-ready");
  function initTransportCarousel() {
    var track = document.getElementById("transportTrack");
    var dotsWrap = document.getElementById("transportDots");
    if (!track || !dotsWrap) return;

    var slides = Array.prototype.slice.call(track.querySelectorAll(".transport-card"));
    if (!slides.length) return;

    dotsWrap.innerHTML = "";
    slides.forEach(function (_, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.className = "transport-dot" + (index === 0 ? " active" : "");
      dot.setAttribute("aria-label", "Go to transport " + (index + 1));
      dot.addEventListener("click", function () {
        var target = slides[index].offsetLeft;
        track.scrollTo({ left: target, behavior: "smooth" });
      });
      dotsWrap.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsWrap.querySelectorAll(".transport-dot"));
    var syncDots = function () {
      if (!dots.length) return;
      var index = Math.round(track.scrollLeft / Math.max(track.clientWidth, 1));
      dots.forEach(function (dot, i) { dot.classList.toggle("active", i === index); });
    };

    track.addEventListener("scroll", syncDots, { passive: true });
    window.addEventListener("resize", syncDots);
    syncDots();
  }
  initTransportCarousel();
  function initHeroHeaderReveal() {
    var header = document.querySelector(".home-header");
    var hero = document.querySelector(".hero");
    if (!header || !hero) return;

    var update = function () {
      var heroBottom = hero.getBoundingClientRect().bottom;
      var threshold = 24;
      document.body.classList.toggle("after-hero", heroBottom <= threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
  }
  initHeroHeaderReveal();

  if (!prefersReducedMotion) {
    var revealTargets = document.querySelectorAll(
      ".section-head, .hero-content, .quick-actions, .steps, .cards, .testimonials-grid, .cta, .stats-strip, .how-it-works"
    );

    revealTargets.forEach(function (element) {
      if (
        element.classList.contains("cards") ||
        element.classList.contains("steps") ||
        element.classList.contains("quick-actions") ||
        element.classList.contains("testimonials-grid") ||
        element.classList.contains("stats-strip")
      ) {
        element.classList.add("stagger");
      } else {
        element.classList.add("reveal");
      }
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    revealTargets.forEach(function (element) {
      observer.observe(element);
    });
  } else {
    document.querySelectorAll(".reveal, .stagger").forEach(function (element) {
      element.classList.add("in-view");
    });
  }

  var statsSection = document.querySelector(".stats-strip");
  var statValues = document.querySelectorAll(".stat-value");
  if (statsSection && statValues.length) {
    var hasStarted = false;

    var animateCount = function (node) {
      var target = parseInt(node.getAttribute("data-target"), 10) || 0;
      var suffix = node.getAttribute("data-suffix") || "";
      var duration = 1200;
      var startTs = null;

      var tick = function (timestamp) {
        if (!startTs) startTs = timestamp;
        var progress = Math.min((timestamp - startTs) / duration, 1);
        var value = Math.floor(target * progress);
        node.textContent = String(value) + suffix;
        if (progress < 1) {
          window.requestAnimationFrame(tick);
        }
      };

      window.requestAnimationFrame(tick);
    };

    var startCounters = function () {
      if (hasStarted) return;
      hasStarted = true;
      statValues.forEach(function (node) {
        animateCount(node);
      });
    };

    if (prefersReducedMotion) {
      startCounters();
    } else {
      var statObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              startCounters();
            }
          });
        },
        { threshold: 0.35 }
      );
      statObserver.observe(statsSection);
    }
  }

  if (!prefersReducedMotion) {
    var ctaImage = document.querySelector(".cta img");
    if (ctaImage) {
      window.addEventListener("scroll", function () {
        var rect = ctaImage.getBoundingClientRect();
        var viewportH = window.innerHeight || document.documentElement.clientHeight;
        if (rect.top < viewportH && rect.bottom > 0) {
          var ratio = (viewportH - rect.top) / (viewportH + rect.height);
          var translate = (ratio - 0.5) * 14;
          ctaImage.style.transform = "scale(1.04) translateY(" + translate.toFixed(2) + "px)";
        }
      });
    }
  }

  document.querySelectorAll("a[href]").forEach(function (link) {
    link.addEventListener("click", function (event) {
      var href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      if (link.target === "_blank" || event.ctrlKey || event.metaKey) return;
      if (!href.endsWith(".html") && !href.includes(".html?")) return;
      event.preventDefault();
      document.body.classList.add("page-leave");
      window.setTimeout(function () {
        window.location.href = href;
      }, 180);
    });
  });

  function createSupportWidget() {
    var widget = document.createElement("div");
    widget.className = "support-widget";
    widget.innerHTML =
      '<button id="supportFab" class="support-fab" type="button" aria-label="Open customer support">Support</button>' +
      '<div id="supportPanel" class="support-panel hidden" role="dialog" aria-modal="false">' +
      '<div class="support-head">' +
      '<h3 id="supportTitle">Customer Support</h3>' +
      '<button id="supportClose" type="button" aria-label="Close">x</button>' +
      "</div>" +
      '<p id="supportText">Leave a message and our team will get back to you. For faster replies, continue on WhatsApp.</p>' +
      '<textarea id="supportMessage" rows="4" placeholder="Type your message..."></textarea>' +
      '<button id="supportSend" class="support-send" type="button">Send message</button>' +
      '<div id="supportAfter" class="support-after hidden">' +
      '<p id="supportAfterText">Message received. For a faster response, click below:</p>' +
      '<a id="supportWhatsapp" class="support-wa" target="_blank" rel="noopener noreferrer" href="#">Open WhatsApp</a>' +
      "</div>" +
      "</div>";

    document.body.appendChild(widget);

    var fab = document.getElementById("supportFab");
    var panel = document.getElementById("supportPanel");
    var closeBtn = document.getElementById("supportClose");
    var sendBtn = document.getElementById("supportSend");
    var msg = document.getElementById("supportMessage");
    var after = document.getElementById("supportAfter");
    var wa = document.getElementById("supportWhatsapp");
    var ticking = false;

    function updateWidgetVisibility() {
      var nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 190;
      var panelOpen = !panel.classList.contains("hidden");
      widget.classList.toggle("support-hidden", nearBottom && !panelOpen);
      ticking = false;
    }

    function uiCopy() {
      var isFr = window.CARGOLINK_LANG === "fr";
      document.getElementById("supportTitle").textContent = isFr ? "Service client" : "Customer Support";
      document.getElementById("supportText").textContent = isFr
        ? "Laissez un message et notre equipe vous repondra. Pour une reponse plus rapide, poursuivez sur WhatsApp."
        : "Leave a message and our team will get back to you. For faster replies, continue on WhatsApp.";
      msg.placeholder = isFr ? "Ecrivez votre message..." : "Type your message...";
      sendBtn.textContent = isFr ? "Envoyer" : "Send message";
      document.getElementById("supportAfterText").textContent = isFr
        ? "Message recu. Pour une reponse plus rapide, cliquez ci-dessous :"
        : "Message received. For a faster response, click below:";
      wa.textContent = isFr ? "Ouvrir WhatsApp" : "Open WhatsApp";
      fab.textContent = "Support";
      fab.setAttribute("aria-label", isFr ? "Ouvrir le service client" : "Open customer support");
    }

    uiCopy();
    window.addEventListener("cargolink:langchange", uiCopy);

    fab.addEventListener("click", function () {
      panel.classList.toggle("hidden");
      widget.classList.remove("support-hidden");
      uiCopy();
    });

    closeBtn.addEventListener("click", function () {
      panel.classList.add("hidden");
      updateWidgetVisibility();
    });

    sendBtn.addEventListener("click", function () {
      var text = (msg.value || "").trim();
      if (!text) {
        msg.focus();
        return;
      }
      var whatsappNumber = "15037537845";
      var prefix = window.CARGOLINK_LANG === "fr"
        ? "Bonjour, j'ai besoin d'aide pour ma livraison: "
        : "Hello, I need help with my shipment: ";
      wa.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(prefix + text);
      after.classList.remove("hidden");
      sendBtn.disabled = true;
      msg.disabled = true;
    });

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateWidgetVisibility);
    }, { passive: true });

    window.addEventListener("resize", updateWidgetVisibility);
    updateWidgetVisibility();
  }

  createSupportWidget();

  document.querySelectorAll("[data-support-open]").forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      var fab = document.getElementById("supportFab");
      var panel = document.getElementById("supportPanel");
      if (!fab || !panel) return;
      if (panel.classList.contains("hidden")) fab.click();
    });
  });
})();















