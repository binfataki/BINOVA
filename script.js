/* BINOVA SYSTEMS — script.js
   Aucune dépendance. Fonctions : bascule FR/EN, menu mobile, section active, formulaire mailto. */
(function () {
  "use strict";

  var EMAIL = "binovasystems@gmail.com"; // adresse officielle, à conserver telle quelle
  var WA_NUMBER = "243977849144";
  var STORAGE_KEY = "binova-lang";

  /* ---------- Textes anglais (le français est lu dans le HTML) ---------- */
  var EN = {
    meta_desc: "BINOVA SYSTEMS turns real operational needs into simple, structured and useful digital tools: systems, automation, data, reports and digital products.",
    skip: "Skip to content",
    brand_home: "BINOVA SYSTEMS — home",
    nav_label: "Main navigation",
    nav_home: "Home", nav_solutions: "Solutions", nav_work: "Work & products",
    nav_approach: "Approach", nav_founder: "Founder", nav_contact: "Contact",
    lang_label: "Language",
    menu_open: "Open menu", menu_close: "Close menu",

    hero_title: "Problems deserve better than ordinary solutions.",
    hero_lede: "We turn operational needs into digital systems designed to simplify work, structure data and improve performance.",
    hero_cta1: "Discover our solutions",
    hero_cta2: "Let’s talk about your project",
    hero_audience: "For companies, institutions, schools, organizations, associations, agencies, entrepreneurs and individuals with a concrete digital need.",
    node_elimu: "ELIMU — see the project",
    node_extractor: "EXTRACTOR — see the project",
    node_mve: "MVE — see the project",
    node_pe: "Poissonnerie de l’Est — see the project",
    alt_elimu: "ELIMU software icon",
    alt_extractor: "EXTRACTOR solution icon",
    alt_mve: "MVE solution emblem",
    alt_pe: "Poissonnerie de l’Est logo",
    chip_online: "Online", chip_private: "Private",
    sysmap_cap: "Diagram: BINOVA SYSTEMS at the center, linked to its four projects: ELIMU, EXTRACTOR, MVE and Poissonnerie de l’Est.",
    fact1_t: "Projects presented", fact2_t: "Available online", fact3_t: "Private solutions",

    sol_title: "What BINOVA designs",
    sol_intro: "BINOVA SYSTEMS turns real operational needs into simple, structured and useful digital tools.",
    cap1_t: "Systems design",
    cap1_d: "We design tools shaped around the roles, workflows and real decisions of an organization.",
    cap1_a: "Roles", cap1_b: "Workflows", cap1_c: "Decisions",
    cap2_t: "Automation",
    cap2_d: "We reduce repetitive tasks and organize operations to limit errors and wasted time.",
    cap2_a: "Repeated task", cap2_b: "Clear rule", cap2_c: "Fewer errors",
    cap3_t: "Data & reports",
    cap3_d: "We structure data to make tracking, analysis and useful reporting easier.",
    cap3_a: "Data", cap3_b: "Structure", cap3_c: "Reports",
    cap4_t: "Digital products",
    cap4_d: "We build software, portals, internal tools and digital experiences suited to each context.",
    cap4_a: "Software", cap4_b: "Portals", cap4_c: "Internal tools",

    work_title: "Work & products",
    work_intro: "Two projects are publicly accessible. Two solutions are reserved for the organizations concerned: they are shown without screenshots or confidential data.",
    grp_public: "Available online",
    grp_private: "Private solutions for businesses",
    new_tab: "(opens in a new tab)",
    status_elimu: "Product available online",
    cat_elimu: "Digital product",
    desc_elimu: "ELIMU is a school and financial management software designed to structure a school’s operations. The project is built on local operation: it helps organize academic, administrative and financial information.",
    elimu_1: "Local software and local database",
    elimu_2: "Excel import and export",
    elimu_3: "Backups",
    elimu_4: "Structured data for operational follow-up",
    elimu_5: "Complementary portals when needed",
    btn_open_elimu: "Open ELIMU",
    status_pe: "Project available online",
    cat_pe: "Showcase and ordering website",
    desc_pe: "A showcase ordering website designed to present the offer and make placing an order easier.",
    pe_1: "Visual identity and logo",
    pe_2: "Highlighting the offer",
    pe_3: "Access to ordering",
    pe_4: "Comfortable browsing on smartphones",
    btn_open_pe: "Visit the website",
    status_private: "Private solution for businesses",
    cat_ex: "Data processing and automation",
    desc_ex: "A local application for processing declarations and structured documents. A private solution for organizations that want to structure document processing and report production.",
    ex_1: "Data extraction from declarations",
    ex_2: "PDF and XML file processing",
    ex_3: "Report generation, Excel and PDF export",
    ex_4: "Optional financial report",
    ex_5: "Local operation, private complementary tools",
    btn_demo: "Request a presentation",
    cat_mve: "Data collection and structuring",
    desc_mve: "A private solution for collecting and structuring field data, for organizations that need clearer, better organized information.",
    mve_1: "Data collection",
    mve_2: "Structuring and organizing field information",
    mve_3: "Preparing data for analysis or reports",

    app_title: "An approach that starts in the field",
    app_intro: "A useful system starts with understanding the real work. BINOVA follows a simple path, from observation to support.",
    step1_t: "Observe", step1_d: "Understand real operations, roles and how information flows.",
    step2_t: "Identify", step2_d: "Spot the blockers: repetitive tasks, scattered data, reports that are hard to produce.",
    step3_t: "Design", step3_d: "Build a system suited to the context and simple to use.",
    step4_t: "Support", step4_d: "Follow the digital project alongside the organization so it truly serves its operations.",
    who_t: "Who is it for?",
    who_1: "Companies", who_2: "Institutions", who_3: "Schools", who_4: "Organizations",
    who_5: "Associations", who_6: "Agencies", who_7: "Entrepreneurs", who_8: "Individuals with a concrete need",
    be_new: "is read as “BE NEW”.",

    alt_founder: "Portrait of Shadrack TAWAMO BIN-FATAKI, founder of BINOVA SYSTEMS",
    fd_p1: "BINOVA SYSTEMS was founded by Shadrack TAWAMO BIN-FATAKI, with a simple conviction: technology should clarify work, structure information and help people act better.",
    fd_p2: "His approach starts with observing real operations, identifying blockers, then designing a system suited to the context.",
    fd_btn1: "Contact BINOVA", fd_btn2: "Write on WhatsApp", fd_btn3: "Send an e-mail",

    ct_title: "Let’s talk about your project",
    ct_intro: "Describe your operational need. BINOVA replies by e-mail or on WhatsApp.",
    ct_email: "E-mail", ct_phone: "Phone",
    ct_btn_wa: "Write on WhatsApp", ct_btn_mail: "Send an e-mail",
    form_t: "Prepare a message",
    f_name: "Name", f_org: "Organization (optional)", f_mail: "Your e-mail", f_msg: "Your need",
    f_error: "Please enter your name, a valid e-mail and your need.",
    f_send: "Prepare the e-mail",
    f_note: "No data is stored on this site: the button opens your e-mail app with the message pre-filled, for you to send yourself.",

    foot_nav: "Footer navigation", foot_nav_t: "Navigation",
    foot_public: "Public projects",
    foot_private: "EXTRACTOR and MVE are private solutions, reserved for the organizations concerned.",
    foot_contact: "Contact",
    foot_call: "Call: +243 977 849 144",
    foot_rights: "All rights reserved."
  };

  /* Textes français uniquement utilisés dans des attributs (absents du HTML) */
  var FR_ATTR = {
    node_elimu: "ELIMU — voir le projet",
    node_extractor: "EXTRACTOR — voir le projet",
    node_mve: "MVE — voir le projet",
    node_pe: "Poissonnerie de l’Est — voir le projet",
    menu_open: "Ouvrir le menu", menu_close: "Fermer le menu"
  };

  var WA = {
    fr: {
      general: "Bonjour BINOVA, je souhaite obtenir des informations concernant vos solutions.",
      extractor: "Bonjour BINOVA, je souhaite une présentation de la solution EXTRACTOR.",
      mve: "Bonjour BINOVA, je souhaite une présentation de la solution MVE."
    },
    en: {
      general: "Hello BINOVA, I would like information about your solutions.",
      extractor: "Hello BINOVA, I would like a presentation of the EXTRACTOR solution.",
      mve: "Hello BINOVA, I would like a presentation of the MVE solution."
    }
  };

  var MAIL = {
    fr: { subject: "Demande d’information — BINOVA SYSTEMS", name: "Nom", org: "Organisation", email: "E-mail", msg: "Besoin", hello: "Bonjour BINOVA," },
    en: { subject: "Enquiry — BINOVA SYSTEMS", name: "Name", org: "Organization", email: "E-mail", msg: "Need", hello: "Hello BINOVA," }
  };

  var root = document.documentElement;
  var lang = "fr";
  var frText = {};   // cache des textes français lus dans le HTML
  var frAttr = {};   // cache des attributs français

  function $all(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }

  /* ---------- Cache FR ---------- */
  $all("[data-i18n]").forEach(function (el) {
    var k = el.getAttribute("data-i18n");
    if (!(k in frText)) frText[k] = el.textContent;
  });
  $all("[data-i18n-attr]").forEach(function (el) {
    el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
      var p = pair.split("=");
      var attr = p[0].trim(), key = p[1].trim();
      if (FR_ATTR[key]) frAttr[key] = FR_ATTR[key];
      else if (!(key in frAttr)) frAttr[key] = el.getAttribute(attr);
    });
  });

  /* ---------- Application de la langue ---------- */
  function applyLang(next, persist) {
    lang = next === "en" ? "en" : "fr";
    root.setAttribute("lang", lang);

    $all("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      var v = lang === "en" ? EN[k] : frText[k];
      if (typeof v === "string") el.textContent = v;
    });

    $all("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var p = pair.split("=");
        var attr = p[0].trim(), key = p[1].trim();
        var v = lang === "en" ? EN[key] : frAttr[key];
        if (typeof v === "string") el.setAttribute(attr, v);
      });
    });

    $all("[data-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-lang") === lang ? "true" : "false");
    });

    $all("[data-wa]").forEach(function (a) {
      a.setAttribute("href", "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(WA[lang][a.getAttribute("data-wa")]));
    });

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", lang === "en" ? EN.meta_desc : frAttr.meta_desc);

    updateMenuLabel();
    var err = document.getElementById("form-error");
    if (err) err.textContent = lang === "en" ? EN.f_error : frText.f_error;

    if (persist) { try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* stockage indisponible : sans conséquence */ } }
  }

  /* ---------- Menu mobile ---------- */
  var nav = document.getElementById("site-nav");
  var menuBtn = document.querySelector(".menu-btn");

  function updateMenuLabel() {
    if (!menuBtn) return;
    var open = menuBtn.getAttribute("aria-expanded") === "true";
    var key = open ? "menu_close" : "menu_open";
    menuBtn.setAttribute("aria-label", lang === "en" ? EN[key] : FR_ATTR[key]);
  }
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    nav.classList.toggle("is-open", open);
    updateMenuLabel();
  }
  if (menuBtn) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setMenu(false);
    });
  }

  /* ---------- Sélecteur de langue ---------- */
  $all("[data-lang]").forEach(function (b) {
    b.addEventListener("click", function () { applyLang(b.getAttribute("data-lang"), true); });
  });

  /* ---------- Section active dans la navigation ---------- */
  var links = $all(".nav a[href^='#']");
  var map = {};
  links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        var a = map[en.target.id];
        if (a) a.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) io.observe(s);
    });
  }

  /* ---------- Formulaire : ouverture du client e-mail (aucun envoi serveur) ---------- */
  var form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements.name, org = form.elements.org, mail = form.elements.email, msg = form.elements.message;
      var ok = true;
      [name, mail, msg].forEach(function (f) {
        var valid = f.value.trim() !== "" && (f !== mail || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value.trim()));
        f.setAttribute("aria-invalid", valid ? "false" : "true");
        if (!valid) ok = false;
      });
      var err = document.getElementById("form-error");
      err.hidden = ok;
      if (!ok) {
        var first = form.querySelector('[aria-invalid="true"]');
        if (first) first.focus();
        return;
      }
      var t = MAIL[lang];
      var body = t.hello + "\n\n" + msg.value.trim() + "\n\n—\n" +
        t.name + " : " + name.value.trim() + "\n" +
        (org.value.trim() ? t.org + " : " + org.value.trim() + "\n" : "") +
        t.email + " : " + mail.value.trim();
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(t.subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- Année du pied de page ---------- */
  var y = document.getElementById("year");
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- Langue initiale : choix mémorisé, ?lang=en, sinon français ---------- */
  var initial = "fr";
  try {
    var q = new URLSearchParams(window.location.search).get("lang");
    var saved = localStorage.getItem(STORAGE_KEY);
    if (q === "en" || q === "fr") initial = q;
    else if (saved === "en" || saved === "fr") initial = saved;
  } catch (e) { /* ignore */ }
  applyLang(initial, false);
})();

/* ---------- Sections dépliables : le visiteur choisit le niveau de détail ---------- */
(function () {
  var configs = {
    solutions: { body: [".caps"], label: "Découvrir les solutions" },
    realisations: { body: [".group-title", ".public-grid", ".private-grid"], label: "Voir les réalisations" },
    approche: { body: [".steps", ".audience-block"], label: "Découvrir notre approche" },
    fondateur: { body: [".founder"], label: "Découvrir le fondateur" }
  };

  Object.keys(configs).forEach(function (id) {
    var section = document.querySelector('[data-collapsible-section="' + id + '"]');
    if (!section) return;
    var config = configs[id];
    var button = document.createElement("button");
    button.type = "button";
    button.className = "section-toggle";
    button.setAttribute("aria-expanded", "false");
    button.innerHTML = '<span>' + config.label + '</span><b aria-hidden="true">+</b>';
    var anchor = section.querySelector(".section-head");
    if (id === "fondateur") {
      var founder = section.querySelector(".founder");
      var preview = document.createElement("div");
      preview.className = "founder-preview";
      preview.innerHTML = '<p class="eyebrow">FONDATEUR</p><h2>Shadrack TAWAMO <span class="nobr">BIN-FATAKI</span></h2><p>Découvrir la vision derrière BINOVA SYSTEMS.</p>';
      preview.appendChild(button);
      section.insertBefore(preview, founder);
    } else if (anchor) anchor.appendChild(button);
    config.body.forEach(function (selector) {
      section.querySelectorAll(selector).forEach(function (element) {
        element.classList.add("collapsible-body");
      });
    });
    section.classList.add("is-collapsed");
    button.addEventListener("click", function () {
      var open = section.classList.toggle("is-open");
      section.classList.toggle("is-collapsed", !open);
      button.setAttribute("aria-expanded", String(open));
      button.querySelector("b").textContent = open ? "−" : "+";
    });
  });
})();


