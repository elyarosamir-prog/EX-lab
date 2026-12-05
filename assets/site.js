/* EX LAB shared script: header, language toggle (EN/AR), interactions, 3D hero */
(function () {
  "use strict";
  var ROOT = new URL("../", document.currentScript.src).href;
  var doc = document.documentElement;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  doc.classList.add("js");

  /* ---------- fonts (Arabic-friendly) ---------- */
  var f = document.createElement("link");
  f.rel = "stylesheet";
  f.href = "https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap";
  document.head.appendChild(f);

  /* ---------- translations ---------- */
  var T = {
    en: {
      home: "Home", courses: "Courses", simulation: "Simulation", encyclopedia: "Encyclopedia", community: "Community",
      login: "Log in", signup: "Sign up", profile: "Profile", lang_btn: "عربي", lang_aria: "Switch to Arabic", menu: "Menu", account: "Account",
      eyebrow: "Interactive science platform",
      title1: "Explore science.", title2: "Bring it to life in the virtual lab.",
      sub: "An interactive learning platform for microbiology, zoology and medicine, built around virtual lab simulations.",
      rotor: "Today you can take your place in the scientific world by",
      words: ["plore.", "perience.", "periment.", "lab."],
      cta1: "Start exploring", cta2: "Browse courses",
      values: "Our core values",
      v1: "Scientific excellence", v1p: "Accurate, carefully reviewed scientific content.",
      v2: "Hands-on learning", v2p: "Virtual experiments that feel like the real lab.",
      v3: "Innovation", v3p: "Modern tools that make science closer and more fun.",
      v4: "Accessibility", v4p: "Learn from anywhere, on any device.",
      video: "Take a look inside",
      what: "What can you do?",
      c1p: "Learn through guided scientific experiences.",
      c2p: "Explore organisms, taxonomy, habitats and characteristics.",
      c3p: "Experience scientific experiments in a virtual environment.",
      c4p: "Connect, share knowledge and explore science together.",
      open: "Open", rights: "© 2026 EX LAB. All rights reserved."
    },
    ar: {
      home: "الرئيسية", courses: "الدورات", simulation: "المحاكاة", encyclopedia: "الموسوعة", community: "المجتمع",
      login: "تسجيل الدخول", signup: "إنشاء حساب", profile: "الملف الشخصي", lang_btn: "EN", lang_aria: "التبديل إلى الإنجليزية", menu: "القائمة", account: "الحساب",
      eyebrow: "منصة علوم تفاعلية",
      title1: "اكتشف العلم.", title2: "وعِشه في المعمل الافتراضي.",
      sub: "منصة تعليمية تفاعلية لطلاب علوم الأحياء الدقيقة والحيوان والطب، مبنية على محاكاة معملية افتراضية.",
      rotor: "النهاردة تقدر تاخد مكانك في عالم العلم عن طريق",
      words: ["الاستكشاف.", "التجربة.", "الاختبار.", "المعمل."],
      cta1: "ابدأ الاستكشاف", cta2: "تصفّح الدورات",
      values: "قيمنا الأساسية",
      v1: "التميّز العلمي", v1p: "محتوى علمي دقيق ومراجَع بعناية.",
      v2: "التعلّم بالممارسة", v2p: "تجارب افتراضية تحاكي المعمل الحقيقي.",
      v3: "الابتكار", v3p: "أدوات حديثة تجعل العلم أقرب وأمتع.",
      v4: "سهولة الوصول", v4p: "تعلّم من أي مكان وعلى أي جهاز.",
      video: "ألقِ نظرة من الداخل",
      what: "ماذا تستطيع أن تفعل؟",
      c1p: "تعلّم عبر تجارب علمية موجَّهة.",
      c2p: "اكتشف الكائنات الحية وتصنيفها وبيئاتها وخصائصها.",
      c3p: "جرّب التجارب العلمية في بيئة افتراضية.",
      c4p: "تواصل وشارك المعرفة واستكشف العلم مع الآخرين.",
      open: "افتح", rights: "© 2026 إكس لاب. جميع الحقوق محفوظة."
    }
  };
  var lang = "en";
  try { lang = localStorage.getItem("exlab-lang") || (/^ar/i.test(navigator.language) ? "ar" : "en"); } catch (e) {}
  if (!T[lang]) lang = "en";
  var t = function (k) { return T[lang][k] != null ? T[lang][k] : k; };

  /* ---------- header ---------- */
  var ICON_USER = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"/></svg>';
  var PAGES = [
    ["home", "index.html", ""], ["courses", "courses/index.html", "/courses/"], ["simulation", "simulation/index.html", "/simulation/"],
    ["encyclopedia", "endcyclopedia/en.html", "/endcyclopedia/"], ["community", "community/index.html", "/community/"]
  ];
  function activeKey() {
    var p = location.pathname;
    for (var i = 1; i < PAGES.length; i++) if (PAGES[i][2] && p.indexOf(PAGES[i][2]) !== -1) return PAGES[i][0];
    if (p.indexOf("/oraganism/") !== -1) return "encyclopedia";
    return /\/(login_signup_page)\//.test(p) ? "" : "home";
  }
  var nav;
  function buildNav() {
    var host = $("#exnav");
    if (!host) return;
    var cur = activeKey();
    var links = PAGES.map(function (p) {
      return '<a href="' + ROOT + p[1] + '" data-i18n="' + p[0] + '"' + (p[0] === cur ? ' class="is-active" aria-current="page"' : "") + "></a>";
    }).join("");
    var login = ROOT + "login_signup_page/login.html";
    host.insertAdjacentHTML("beforeend",
      '<header class="exnav"><div class="exnav__bar">' +
      '<a class="exn-brand" href="' + ROOT + 'index.html"><img src="' + ROOT + 'imgs/favicon_io/favicon-32x32.png" alt="" width="30" height="30"><span>EX LAB</span></a>' +
      '<nav class="exn-links" id="exnLinks">' + links + "</nav>" +
      '<div class="exn-actions">' +
      '<button class="exn-lang" type="button" id="exnLang"></button>' +
      '<div class="exn-acc"><button class="exn-accbtn" type="button" aria-haspopup="true" aria-expanded="false" data-i18n-aria="account">' + ICON_USER + "</button>" +
      '<div class="exn-menu"><a href="' + login + '" data-i18n="login"></a><a href="' + login + '" data-i18n="signup"></a><a href="' + login + '" data-i18n="profile"></a></div></div>' +
      '<button class="exn-burger" type="button" aria-expanded="false" aria-controls="exnLinks" data-i18n-aria="menu"><span></span><span></span><span></span></button>' +
      "</div></div></header>");
    nav = $(".exnav", host);

    var burger = $(".exn-burger", nav), acc = $(".exn-acc", nav), accBtn = $(".exn-accbtn", nav);
    function setMenu(open) { nav.classList.toggle("open", open); burger.setAttribute("aria-expanded", String(open)); }
    function setAcc(open) { acc.classList.toggle("open", open); accBtn.setAttribute("aria-expanded", String(open)); }
    burger.addEventListener("click", function () { setAcc(false); setMenu(!nav.classList.contains("open")); });
    accBtn.addEventListener("click", function (e) { e.stopPropagation(); setMenu(false); setAcc(!acc.classList.contains("open")); });
    document.addEventListener("click", function (e) { if (!nav.contains(e.target)) { setMenu(false); setAcc(false); } else if (!acc.contains(e.target)) setAcc(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setMenu(false); setAcc(false); } });
    $("#exnLang", nav).addEventListener("click", function () { setLang(lang === "en" ? "ar" : "en"); });
    $$("#exnLinks a", nav).forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

    var lastY = window.scrollY;
    window.addEventListener("scroll", function () {
      var y = window.scrollY;
      nav.classList.toggle("scrolled", y > 20);
      if (nav.classList.contains("open") || acc.classList.contains("open")) { lastY = y; return; }
      if (y > lastY + 8 && y > 160) nav.classList.add("hide");
      else if (y < lastY - 8 || y < 80) nav.classList.remove("hide");
      lastY = y;
    }, { passive: true });
  }

  /* ---------- language ---------- */
  var rotorTimer, rotorIdx = 0;
  function applyLang() {
    doc.lang = lang;
    var rtl = lang === "ar";
    // only the home page is fully translated: flip its direction; other pages keep their own layout (header still follows the language)
    if (document.body.classList.contains("ex-home")) doc.dir = rtl ? "rtl" : "ltr";
    if (nav) nav.dir = rtl ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    $$("[data-i18n-ph]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph"))); });
    $$("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    var lb = $("#exnLang");
    if (lb) { lb.textContent = t("lang_btn"); lb.setAttribute("aria-label", t("lang_aria")); }
    var w = $("#hxWord");
    if (w) { rotorIdx = 0; w.textContent = t("words")[0]; }
    var ex = $(".hx-ex");
    if (ex) ex.hidden = lang === "ar";
    window.dispatchEvent(new CustomEvent("exlang"));
  }
  function setLang(l) {
    lang = l;
    try { localStorage.setItem("exlab-lang", l); } catch (e) {}
    applyLang();
  }

  /* ---------- interactions ---------- */
  function initInteractions() {
    // ripple on buttons
    document.addEventListener("pointerdown", function (e) {
      var b = e.target.closest && e.target.closest(".hx-btn,.exn-lang,.exn-accbtn,.exn-burger");
      if (!b || reduceMotion) return;
      var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2;
      var d = document.createElement("span");
      d.className = "rip";
      d.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (e.clientX - r.left - s / 2) + "px;top:" + (e.clientY - r.top - s / 2) + "px";
      b.appendChild(d);
      setTimeout(function () { d.remove(); }, 650);
    });
    var fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
    if (fine && !reduceMotion) {
      // magnetic buttons
      $$(".hx-btn").forEach(function (b) {
        b.addEventListener("pointermove", function (e) {
          var r = b.getBoundingClientRect();
          b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.12) + "px," + ((e.clientY - r.top - r.height / 2) * 0.2) + "px)";
        });
        b.addEventListener("pointerleave", function () { b.style.transform = ""; });
      });
      // tilt cards (delegated, so cards rendered later also work)
      document.addEventListener("pointermove", function (e) {
        var c = e.target.closest && e.target.closest(".hx-card");
        if (!c) return;
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--ry", ((x - 0.5) * 8).toFixed(2) + "deg");
        c.style.setProperty("--rx", ((0.5 - y) * 8).toFixed(2) + "deg");
        c.style.setProperty("--mx", (x * 100) + "%");
        c.style.setProperty("--my", (y * 100) + "%");
      });
      document.addEventListener("pointerout", function (e) {
        var c = e.target.closest && e.target.closest(".hx-card");
        if (c && !c.contains(e.relatedTarget)) { c.style.setProperty("--rx", "0deg"); c.style.setProperty("--ry", "0deg"); }
      });
    }
    // scroll reveal
    var items = $$(".reveal");
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
      }, { threshold: 0.12 });
      items.forEach(function (el, i) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); });
    } else items.forEach(function (el) { el.classList.add("in"); });
    // rotating word
    var w = $("#hxWord");
    if (w && !reduceMotion) {
      rotorTimer = setInterval(function () {
        var arr = t("words");
        rotorIdx = (rotorIdx + 1) % arr.length;
        w.textContent = arr[rotorIdx];
        w.classList.remove("swap"); void w.offsetWidth; w.classList.add("swap");
      }, 2200);
    }
  }

  /* ---------- 3D hero (three.js: DNA helix + floating cells + particles) ---------- */
  function initHero3D() {
    var hero = $(".hx-hero"), canvas = hero && $(".hx-canvas", hero);
    if (!canvas) return;
    import("https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js").then(function (THREE) {
      var renderer;
      try { renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: "high-performance" }); }
      catch (e) { hero.classList.add("no-3d"); return; }
      var small = window.innerWidth < 860;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.5 : 2));
      renderer.setClearColor(0x000000, 0);

      var scene = new THREE.Scene();
      var camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.set(0, 0, 7);

      scene.add(new THREE.HemisphereLight(0x9fd8ff, 0x2a0d45, 1.4));
      var key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(3, 4, 5); scene.add(key);
      var rim = new THREE.DirectionalLight(0x8a2be2, 1.6); rim.position.set(-4, -2, -3); scene.add(rim);

      /* DNA helix */
      var helix = new THREE.Group();
      var N = 24, R = 1.0, RISE = 0.25, TWIST = 0.5;
      var matA = new THREE.MeshStandardMaterial({ color: 0x68f76f, emissive: 0x14501a, roughness: 0.28, metalness: 0.25 });
      var matB = new THREE.MeshStandardMaterial({ color: 0x1e88e5, emissive: 0x0b2f55, roughness: 0.28, metalness: 0.25 });
      var matR = new THREE.MeshStandardMaterial({ color: 0xcfc8ff, emissive: 0x2a2060, transparent: true, opacity: 0.7, roughness: 0.4 });
      var sph = new THREE.SphereGeometry(0.13, 24, 24);
      var UP = new THREE.Vector3(0, 1, 0);
      function link(p, q, mat, rad) {
        var d = new THREE.Vector3().subVectors(q, p), len = d.length();
        var m = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad, len, 8), mat);
        m.position.copy(p).add(q).multiplyScalar(0.5);
        m.quaternion.setFromUnitVectors(UP, d.normalize());
        helix.add(m);
      }
      var prevA, prevB;
      for (var i = 0; i < N; i++) {
        var a = i * TWIST, y = (i - N / 2) * RISE;
        var pA = new THREE.Vector3(R * Math.cos(a), y, R * Math.sin(a));
        var pB = new THREE.Vector3(R * Math.cos(a + Math.PI), y, R * Math.sin(a + Math.PI));
        var sA = new THREE.Mesh(sph, matA); sA.position.copy(pA); helix.add(sA);
        var sB = new THREE.Mesh(sph, matB); sB.position.copy(pB); helix.add(sB);
        link(pA, pB, matR, 0.035);
        if (prevA) { link(prevA, pA, matA, 0.05); link(prevB, pB, matB, 0.05); }
        prevA = pA; prevB = pB;
      }
      helix.rotation.z = 0.45;
      scene.add(helix);

      /* floating cells */
      var cells = [];
      var wire = new THREE.MeshBasicMaterial({ color: 0x4fc3f7, wireframe: true, transparent: true, opacity: 0.35 });
      var glass = new THREE.MeshStandardMaterial({ color: 0x68f76f, transparent: true, opacity: 0.16, roughness: 0.1, metalness: 0.1 });
      var nCells = small ? 6 : 11;
      for (var c = 0; c < nCells; c++) {
        var rad = 0.25 + Math.random() * 0.55;
        var cell = new THREE.Group();
        cell.add(new THREE.Mesh(new THREE.IcosahedronGeometry(rad, 1), wire));
        cell.add(new THREE.Mesh(new THREE.SphereGeometry(rad * 0.92, 20, 20), glass));
        cell.add(new THREE.Mesh(new THREE.SphereGeometry(rad * 0.28, 16, 16), matB));
        cell.position.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 8, -1 - Math.random() * 5);
        cell.userData = { vx: (Math.random() - 0.5) * 0.15, vy: (Math.random() - 0.5) * 0.15, rs: (Math.random() - 0.5) * 0.6 };
        cells.push(cell); scene.add(cell);
      }

      /* particles */
      var PN = small ? 160 : 380, pos = new Float32Array(PN * 3);
      for (var k = 0; k < PN; k++) { pos[k * 3] = (Math.random() - 0.5) * 20; pos[k * 3 + 1] = (Math.random() - 0.5) * 11; pos[k * 3 + 2] = -6 + Math.random() * 9; }
      var pg = new THREE.BufferGeometry(); pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      var points = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0x8ee7ff, size: 0.045, transparent: true, opacity: 0.75, sizeAttenuation: true }));
      scene.add(points);

      function layout() {
        var w = hero.clientWidth, h = hero.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h; camera.updateProjectionMatrix();
        var rtl = doc.dir === "rtl";
        if (w >= 860) { helix.position.set((rtl ? -1 : 1) * 2.5, 0, 0); helix.scale.setScalar(1); }
        else { helix.position.set(0, 0.6, -1); helix.scale.setScalar(0.62); }
      }
      layout();
      window.addEventListener("resize", layout);
      window.addEventListener("exlang", layout);

      var mx = 0, my = 0, tx = 0, ty = 0;
      window.addEventListener("pointermove", function (e) { mx = (e.clientX / window.innerWidth - 0.5) * 2; my = (e.clientY / window.innerHeight - 0.5) * 2; }, { passive: true });

      var running = true, last = performance.now(), spin = 0;
      if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { running = es[0].isIntersecting; }).observe(hero);
      function frame(now) {
        requestAnimationFrame(frame);
        if (!running || document.hidden) { last = now; return; }
        var dt = Math.min((now - last) / 1000, 0.05); last = now;
        tx += (mx - tx) * 0.05; ty += (my - ty) * 0.05;
        spin += dt * 0.5;
        var sc = Math.min(window.scrollY / Math.max(window.innerHeight, 1), 1);
        helix.rotation.y = spin + tx * 0.6 + sc * 2;
        helix.rotation.x = ty * 0.25;
        helix.position.y = (window.innerWidth >= 860 ? 0 : 0.6) + Math.sin(now / 1400) * 0.12;
        points.rotation.y += dt * 0.02;
        points.position.x = -tx * 0.35; points.position.y = ty * 0.2;
        cells.forEach(function (cl) {
          var d = cl.userData;
          cl.position.x += d.vx * dt; cl.position.y += d.vy * dt;
          cl.rotation.y += d.rs * dt; cl.rotation.x += d.rs * 0.6 * dt;
          if (cl.position.x > 9) cl.position.x = -9; else if (cl.position.x < -9) cl.position.x = 9;
          if (cl.position.y > 5) cl.position.y = -5; else if (cl.position.y < -5) cl.position.y = 5;
        });
        camera.position.x = tx * 0.4; camera.position.y = -ty * 0.25; camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      }
      if (reduceMotion) { helix.rotation.y = 0.8; renderer.render(scene, camera); }
      else requestAnimationFrame(frame);
    }).catch(function () { hero.classList.add("no-3d"); });
  }

  /* ---------- public API for page scripts ---------- */
  window.EXLAB = {
    lang: function () { return lang; },
    extend: function (o) { Object.keys(o).forEach(function (l) { T[l] = Object.assign(T[l] || {}, o[l]); }); applyLang(); }
  };

  /* ---------- boot ---------- */
  function boot() {
    buildNav();
    applyLang();
    initInteractions();
    initHero3D();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
})();
