(function () {
  var STORAGE_KEY = "cargolink_lang";
  var DEFAULT_LANG = "en";

  function setText(selector, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string") node.textContent = value;
  }

  function setHTML(selector, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string") node.innerHTML = value;
  }

  function setAttr(selector, attr, value) {
    var node = document.querySelector(selector);
    if (node && typeof value === "string") node.setAttribute(attr, value);
  }

  var t = {
    en: {
      index: function () {
        setText(".top-strip .header-tools a", "Track Shipment");
        setText(".top-strip .header-tools span", "United States");
        setText(".top-strip .header-tools strong", "EN");
        setText(".nav-strip .main-nav a:nth-child(1)", "Services");
        setText(".nav-strip .main-nav a:nth-child(2)", "About");
        setText(".nav-strip .main-nav a:nth-child(3)", "Tracking");
        setText(".nav-strip .main-nav a:nth-child(4)", "Contact");
        setAttr("#sideMenuToggle", "aria-label", "Open options");
        setText("#sideMenuTitle", "Options");
        setText("#sideMenuBack", "Back");
        setText(".side-menu-nav a:nth-child(1)", "Track a Shipment");
        setText(".side-menu-nav a:nth-child(2)", "How It Works");
        setText(".side-menu-nav a:nth-child(3)", "Services");
        setText(".side-menu-nav a:nth-child(4)", "Pricing / Quote");
        setText(".side-menu-nav a:nth-child(5)", "Contact Support");
        setText(".nav-strip .main-nav a:nth-child(5)", "Track Shipment");
        setText(".hero-content .eyebrow", "CargoLink International");
        setHTML(".hero-copy-glass h1", "Simplify your <span class='hero-expedition'>shipments</span>");
        setHTML(".hero-copy-glass .lead", "Track your parcels in real time with <span class='brand-inline'><span class='brand-cargo'>Cargo</span><span class='brand-link'>Link</span></span>.");
        setText(".welcome-kicker", "Welcome Transportation Company");
        setText(".welcome-intro h2", "Providing Full Range of Transportation Worldwide");
        setText(".welcome-copy", "At CargoLink, we specialize in getting your shipments where they need to go quickly, securely, and stress-free. Whether shipping across the country or across the globe, our reliable logistics and customer-first approach keep every delivery on time.");
        setText(".welcome-list li:nth-child(1)", "Reliable & On-Time Delivery");
        setText(".welcome-list li:nth-child(2)", "Worldwide Reach");
        setText(".welcome-list li:nth-child(3)", "Customer-First Service");
        setText(".welcome-cta .label", "Explore More");
        setText(".hero-explore-btn .label", "Explore More");
        setText(".quote-tab.active", "Request A Quote");
        setText(".quote-tab-link", "Track & Trace");
        setText("#quoteEyebrow", "Quote");
        setText("#quoteTitle", "Request a Shipping Quote");
        setText("#quoteLead", "Tell us about your shipment and we will send pricing quickly.");
        setText("#personalDataLegend", "Personal Data");
        setText("#shipmentDataLegend", "Shipment Data");
        setText("#servicesLegend", "Additional Services");
        setAttr("#quoteName", "placeholder", "Name");
        setAttr("#quoteEmail", "placeholder", "Email");
        setAttr("#quotePhone", "placeholder", "Phone");
        setAttr("#freightType", "placeholder", "Freight Type");
        setAttr("#cityDeparture", "placeholder", "City of Departure");
        setAttr("#cityDelivery", "placeholder", "Delivery City");
        setAttr("#incotermsField", "placeholder", "Incoterms (EXW, FOB, CIF...)");
        setAttr("#weightField", "placeholder", "Weight (kg)");
        setAttr("#heightField", "placeholder", "Height (cm)");
        setAttr("#widthField", "placeholder", "Width (cm)");
        setAttr("#lengthField", "placeholder", "Length (cm)");
        setText("#optExpress", "Express Delivery");
        setText("#optInsurance", "Insurance");
        setText("#optPackaging", "Packaging");
        setText("#quoteSubmit", "Request For A Quote");
        setText("#quoteHint", "Response time: usually within 24 hours.");
        setText(".quick-actions article:nth-child(1) h3", "Ship now");
        setText(".quick-actions article:nth-child(1) p", "Find the right service to ship quickly.");
        setText(".quick-actions article:nth-child(2) h3", "Get a quote");
        setText(".quick-actions article:nth-child(2) p", "Estimate costs and compare delivery options.");
        setText(".quick-actions article:nth-child(3) h3", "Business account");
        setText(".quick-actions article:nth-child(3) p", "Unlock company pricing and dedicated support.");
        setText(".stats-strip .stat-card:nth-child(1) p", "Countries covered");
        setText(".stats-strip .stat-card:nth-child(2) p", "Operational support");
        setText(".stats-strip .stat-card:nth-child(3) p", "On-time delivery rate");
        setText("#how-it-works .section-head h2", "How it works?");
        setText("#how-it-works .section-head p", "Track your shipments easily by following these simple steps.");
        setHTML(".steps .step-card:nth-child(1) h3", "<span>Step 1:</span> Enter tracking number");
        setText(".steps .step-card:nth-child(1) p", "Enter your tracking number in the search bar.");
        setHTML(".steps .step-card:nth-child(2) h3", "<span>Step 2:</span> Real-time tracking");
        setText(".steps .step-card:nth-child(2) p", "Check shipment progress at every stage.");
        setHTML(".steps .step-card:nth-child(3) h3", "<span>Step 3:</span> Delivery");
        setText(".steps .step-card:nth-child(3) p", "Receive confirmation as soon as your shipment is delivered.");
        setText("#services .section-head .eyebrow", "Our services");
        setText("#services .section-head h2", "A complete logistics chain");
        setText("#services .transport-card:nth-child(1) h3", "Air Freight");
        setText("#services .transport-card:nth-child(1) p", "Urgent deliveries with real-time visibility.");
        setText("#services .transport-card:nth-child(2) h3", "Ocean Freight");
        setText("#services .transport-card:nth-child(2) p", "Competitive solutions for large international volumes.");
        setText("#services .transport-card:nth-child(3) h3", "Road Transport");
        setText("#services .transport-card:nth-child(3) p", "Regional and domestic distribution with optimized planning.");
        setText("#services .transport-card:nth-child(4) h3", "Customs & Compliance");
        setText("#services .transport-card:nth-child(4) p", "Documentation and compliance support to speed up your flow.");
        document.querySelectorAll("#services .transport-cta .label").forEach(function (n) { n.textContent = "Explore More"; });
        setText("#apropos .eyebrow", "About");
        setText("#apropos h2", "Your trusted shipping partner");
        setText("#apropos > div > p", "CargoLink supports businesses and individuals with smooth, secure and trackable shipments.");
        setText("#apropos .ticks li:nth-child(1)", "End-to-end visibility");
        setText("#apropos .ticks li:nth-child(2)", "Responsive operations team");
        setText("#apropos .ticks li:nth-child(3)", "Standardized multi-country tracking");
        setText("#agents .section-head .eyebrow", "Team");
        setText("#agents .section-head h2", "Freight experts by your side");
        setText("#agents .agent-card:nth-child(1) .agent-years", "12 Years");
        setText("#agents .agent-card:nth-child(1) .agent-role", "Head of Operations");
        setText("#agents .agent-card:nth-child(2) .agent-years", "9 Years");
        setText("#agents .agent-card:nth-child(2) .agent-role", "Customer Success Manager");
        setText("#agents .agent-card:nth-child(3) .agent-years", "11 Years");
        setText("#agents .agent-card:nth-child(3) .agent-role", "International Freight Coordinator");
        setText(".testimonials .section-head .eyebrow", "Trusted by clients");
        setText(".testimonials .section-head h2", "Customer testimonials");
        setText(".cta-content h2", "Ready to optimize your shipments?");
        setText(".cta-content p", "Start your first tracking in seconds.");
        setText(".cta-content .btn", "Open tracking");
        setText(".site-footer > div:nth-child(1) p", "CargoLink - International logistics platform.");
        setText(".site-footer > div:nth-child(3) h4", "Links");
        setText(".site-footer > div:nth-child(3) a:nth-child(4)", "Legal notice");
        setText(".site-footer > div:nth-child(3) a:nth-child(5)", "Privacy policy");
      },
      tracking: function () {
        setAttr(".tracking-brand-v2", "aria-label", "Back to homepage");
        setAttr("#trackingSearchInput", "placeholder", "Ex: SKH009960661663S");
        setText(".tracking-v2-search-btn", "Track");
        setText(".tracking-v2-search .hint", "Examples: SKH009960661663S, CLK20260327001");
        setText(".site-footer a:nth-child(2)", "Legal notice");
        setText(".site-footer a:nth-child(3)", "Privacy policy");
      },
      contact: function () {
        setText(".main-nav a:nth-child(1)", "Home");
        setText(".main-nav a:nth-child(2)", "Tracking");
        setText("main .eyebrow", "Contact");
        setText("main h1", "Let's discuss your logistics needs");
        setText("main > p", "Our team replies within 24h for shipment and tracking requests.");
        setText(".contact-grid article:nth-child(1) h3", "Contact details");
        setText(".contact-grid article:nth-child(2) h3", "Hours");
      },
      quote: function () {
        setText(".main-nav a:nth-child(1)", "Home");
        setText(".main-nav a:nth-child(2)", "Tracking");
        setText(".main-nav a:nth-child(3)", "Contact");
        setText(".quote-tab.active", "Request A Quote");
        setText(".quote-tab-link", "Track & Trace");
        setText("#quoteEyebrow", "Quote");
        setText("#quoteTitle", "Request a Shipping Quote");
        setText("#quoteLead", "Tell us about your shipment and we will send pricing quickly.");
        setText("#personalDataLegend", "Personal Data");
        setText("#shipmentDataLegend", "Shipment Data");
        setText("#servicesLegend", "Additional Services");
        setAttr("#quoteName", "placeholder", "Name");
        setAttr("#quoteEmail", "placeholder", "Email");
        setAttr("#quotePhone", "placeholder", "Phone");
        setAttr("#freightType", "placeholder", "Freight Type");
        setAttr("#cityDeparture", "placeholder", "City of Departure");
        setAttr("#cityDelivery", "placeholder", "Delivery City");
        setAttr("#incotermsField", "placeholder", "Incoterms (EXW, FOB, CIF...)");
        setAttr("#weightField", "placeholder", "Weight (kg)");
        setAttr("#heightField", "placeholder", "Height (cm)");
        setAttr("#widthField", "placeholder", "Width (cm)");
        setAttr("#lengthField", "placeholder", "Length (cm)");
        setText("#optExpress", "Express Delivery");
        setText("#optInsurance", "Insurance");
        setText("#optPackaging", "Packaging");
        setText("#quoteSubmit", "Request For A Quote");
        setText("#quoteHint", "Response time: usually within 24 hours.");
        setText(".site-footer p", "© 2026 CargoLink. All rights reserved.");
        setText(".site-footer a:nth-child(2)", "Legal notice");
        setText(".site-footer a:nth-child(3)", "Privacy policy");
      },
      legal: function () {
        setText("main h1", "Legal notice");
        setText("main p:last-child a", "Back to homepage");
      },
      privacy: function () {
        setText("main h1", "Privacy policy");
        setText("main p:last-child a", "Back to homepage");
      }
    },
    fr: {
      index: function () {
        setText(".top-strip .header-tools a", "Suivre un colis");
        setText(".top-strip .header-tools span", "France");
        setText(".top-strip .header-tools strong", "FR");
        setText(".nav-strip .main-nav a:nth-child(1)", "Services");
        setText(".nav-strip .main-nav a:nth-child(2)", "A propos");
        setText(".nav-strip .main-nav a:nth-child(3)", "Tracking");
        setText(".nav-strip .main-nav a:nth-child(4)", "Contact");
        setAttr("#sideMenuToggle", "aria-label", "Ouvrir les options");
        setText("#sideMenuTitle", "Options");
        setText("#sideMenuBack", "Retour");
        setText(".side-menu-nav a:nth-child(1)", "Suivre un colis");
        setText(".side-menu-nav a:nth-child(2)", "Comment ca marche");
        setText(".side-menu-nav a:nth-child(3)", "Services");
        setText(".side-menu-nav a:nth-child(4)", "Tarifs / Devis");
        setText(".side-menu-nav a:nth-child(5)", "Contacter le support");
        setText(".nav-strip .main-nav a:nth-child(5)", "Suivre un colis");
        setText(".hero-content .eyebrow", "CargoLink International");
        setHTML(".hero-copy-glass h1", "Simplifiez vos <span class='hero-expedition'>expeditions</span>");
        setHTML(".hero-copy-glass .lead", "Suivez vos colis en temps reel avec <span class='brand-inline'><span class='brand-cargo'>Cargo</span><span class='brand-link'>Link</span></span>.");
        setText(".welcome-kicker", "Bienvenue Chez CargoLink");
        setText(".welcome-intro h2", "Une gamme complete de solutions de transport");
        setText(".welcome-copy", "Chez CargoLink, nous acheminons vos expeditions rapidement, en toute securite et sans stress. Qu'il s'agisse d'envois nationaux ou internationaux, notre logistique fiable et notre approche orientee client garantissent des livraisons a temps.");
        setText(".welcome-list li:nth-child(1)", "Livraison fiable et ponctuelle");
        setText(".welcome-list li:nth-child(2)", "Couverture internationale");
        setText(".welcome-list li:nth-child(3)", "Service centre client");
        setText(".welcome-cta .label", "Explorer plus");
        setText(".hero-explore-btn .label", "Explorer plus");
        setText(".quote-tab.active", "Demander un devis");
        setText(".quote-tab-link", "Suivi colis");
        setText("#quoteEyebrow", "Devis");
        setText("#quoteTitle", "Demande de devis d'expedition");
        setText("#quoteLead", "Partagez les details de votre envoi et nous vous transmettrons rapidement un tarif.");
        setText("#personalDataLegend", "Informations personnelles");
        setText("#shipmentDataLegend", "Donnees expedition");
        setText("#servicesLegend", "Services additionnels");
        setAttr("#quoteName", "placeholder", "Nom");
        setAttr("#quoteEmail", "placeholder", "Email");
        setAttr("#quotePhone", "placeholder", "Telephone");
        setAttr("#freightType", "placeholder", "Type de fret");
        setAttr("#cityDeparture", "placeholder", "Ville de depart");
        setAttr("#cityDelivery", "placeholder", "Ville de livraison");
        setAttr("#incotermsField", "placeholder", "Incoterms (EXW, FOB, CIF...)");
        setAttr("#weightField", "placeholder", "Poids (kg)");
        setAttr("#heightField", "placeholder", "Hauteur (cm)");
        setAttr("#widthField", "placeholder", "Largeur (cm)");
        setAttr("#lengthField", "placeholder", "Longueur (cm)");
        setText("#optExpress", "Livraison express");
        setText("#optInsurance", "Assurance");
        setText("#optPackaging", "Emballage");
        setText("#quoteSubmit", "Demander un devis");
        setText("#quoteHint", "Delai de reponse: generalement sous 24h.");
        document.querySelectorAll("#services .transport-cta .label").forEach(function (n) { n.textContent = "Explorer plus"; });
        setText(".quick-actions article:nth-child(1) h3", "Envoyer maintenant");
        setText(".quick-actions article:nth-child(1) p", "Trouver le bon service pour expedier rapidement.");
        setText(".quick-actions article:nth-child(2) h3", "Obtenir un devis");
        setText(".quick-actions article:nth-child(2) p", "Estimer les couts et comparer les options de livraison.");
        setText(".quick-actions article:nth-child(3) h3", "Compte professionnel");
        setText(".quick-actions article:nth-child(3) p", "Activez des tarifs entreprise et un support dedie.");
        setText(".stats-strip .stat-card:nth-child(1) p", "Pays desservis");
        setText(".stats-strip .stat-card:nth-child(2) p", "Support operationnel");
        setText(".stats-strip .stat-card:nth-child(3) p", "Livraisons dans les delais");
        setText("#agents .section-head .eyebrow", "Equipe");
        setText("#agents .section-head h2", "Des experts transport a vos cotes");
        setText("#agents .agent-card:nth-child(1) .agent-years", "12 ans");
        setText("#agents .agent-card:nth-child(1) .agent-role", "Chef des operations");
        setText("#agents .agent-card:nth-child(2) .agent-years", "9 ans");
        setText("#agents .agent-card:nth-child(2) .agent-role", "Responsable relation client");
        setText("#agents .agent-card:nth-child(3) .agent-years", "11 ans");
        setText("#agents .agent-card:nth-child(3) .agent-role", "Coordinateur fret international");
        setText("#how-it-works .section-head h2", "Comment ca marche ?");
        setText("#how-it-works .section-head p", "Suivez facilement vos expeditions en suivant ces etapes simples.");
        setHTML(".steps .step-card:nth-child(1) h3", "<span>Etape 1:</span> Entrer le numero");
        setText(".steps .step-card:nth-child(1) p", "Saisissez votre numero de suivi dans la barre de recherche.");
        setHTML(".steps .step-card:nth-child(2) h3", "<span>Etape 2:</span> Suivi en temps reel");
        setText(".steps .step-card:nth-child(2) p", "Consultez la progression de votre colis a chaque etape.");
        setHTML(".steps .step-card:nth-child(3) h3", "<span>Etape 3:</span> Livraison");
        setText(".steps .step-card:nth-child(3) p", "Recevez une confirmation des que votre expedition est livree.");
      },
      tracking: function () {
        setAttr(".tracking-brand-v2", "aria-label", "Retour a l'accueil");
        setAttr("#trackingSearchInput", "placeholder", "Ex: SKH009960661663S");
        setText(".tracking-v2-search-btn", "Suivre");
        setText(".tracking-v2-search .hint", "Exemples: SKH009960661663S, CLK20260327001");
        setText(".site-footer a:nth-child(2)", "Mentions legales");
        setText(".site-footer a:nth-child(3)", "Confidentialite");
      },
      contact: function () {
        setText(".main-nav a:nth-child(1)", "Accueil");
        setText(".main-nav a:nth-child(2)", "Tracking");
        setText("main .eyebrow", "Contact");
        setText("main h1", "Parlons de votre projet logistique");
        setText("main > p", "Notre equipe repond sous 24h pour vos demandes d'expedition et de suivi.");
        setText(".contact-grid article:nth-child(1) h3", "Coordonnees");
        setText(".contact-grid article:nth-child(2) h3", "Horaires");
      },
      quote: function () {
        setText(".main-nav a:nth-child(1)", "Accueil");
        setText(".main-nav a:nth-child(2)", "Tracking");
        setText(".main-nav a:nth-child(3)", "Contact");
        setText(".quote-tab.active", "Demander un devis");
        setText(".quote-tab-link", "Suivi colis");
        setText("#quoteEyebrow", "Devis");
        setText("#quoteTitle", "Demande de devis d'expedition");
        setText("#quoteLead", "Partagez les details de votre envoi et nous vous transmettrons rapidement un tarif.");
        setText("#personalDataLegend", "Informations personnelles");
        setText("#shipmentDataLegend", "Donnees expedition");
        setText("#servicesLegend", "Services additionnels");
        setAttr("#quoteName", "placeholder", "Nom");
        setAttr("#quoteEmail", "placeholder", "Email");
        setAttr("#quotePhone", "placeholder", "Telephone");
        setAttr("#freightType", "placeholder", "Type de fret");
        setAttr("#cityDeparture", "placeholder", "Ville de depart");
        setAttr("#cityDelivery", "placeholder", "Ville de livraison");
        setAttr("#incotermsField", "placeholder", "Incoterms (EXW, FOB, CIF...)");
        setAttr("#weightField", "placeholder", "Poids (kg)");
        setAttr("#heightField", "placeholder", "Hauteur (cm)");
        setAttr("#widthField", "placeholder", "Largeur (cm)");
        setAttr("#lengthField", "placeholder", "Longueur (cm)");
        setText("#optExpress", "Livraison express");
        setText("#optInsurance", "Assurance");
        setText("#optPackaging", "Emballage");
        setText("#quoteSubmit", "Demander un devis");
        setText("#quoteHint", "Delai de reponse: generalement sous 24h.");
        setText(".site-footer p", "© 2026 CargoLink. Tous droits reserves.");
        setText(".site-footer a:nth-child(2)", "Mentions legales");
        setText(".site-footer a:nth-child(3)", "Confidentialite");
      },
      legal: function () {
        setText("main h1", "Mentions legales");
        setText("main p:last-child a", "Retour a l'accueil");
      },
      privacy: function () {
        setText("main h1", "Politique de confidentialite");
        setText("main p:last-child a", "Retour a l'accueil");
      }
    }
  };

  function getLang() {
    var saved = localStorage.getItem(STORAGE_KEY);
    return saved === "fr" || saved === "en" ? saved : DEFAULT_LANG;
  }

  function pageKey() {
    var path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (path === "index.html" || path === "") return "index";
    if (path === "tracking.html") return "tracking";
    if (path === "contact.html") return "contact";
    if (path === "quote.html") return "quote";
    if (path === "mentions-legales.html") return "legal";
    if (path === "politique-confidentialite.html") return "privacy";
    return "index";
  }

  function apply(lang) {
    var key = pageKey();
    document.documentElement.lang = lang;
    window.CARGOLINK_LANG = lang;
    if (t[lang] && t[lang][key]) t[lang][key]();

    var toggle = document.getElementById("langToggle");
    if (toggle) {
      toggle.textContent = lang === "en" ? "FR" : "EN";
      toggle.setAttribute("aria-label", lang === "en" ? "Switch to French" : "Switch to English");
    }
    window.dispatchEvent(new Event("cargolink:langchange"));
    if (window.CARGOLINK_TRACKING_RERENDER) window.CARGOLINK_TRACKING_RERENDER();
  }

  function toggleLang() {
    var next = getLang() === "en" ? "fr" : "en";
    localStorage.setItem(STORAGE_KEY, next);
    apply(next);
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(getLang());
    var toggle = document.getElementById("langToggle");
    if (toggle) toggle.addEventListener("click", toggleLang);
  });
})();
























