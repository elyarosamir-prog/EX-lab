/* EX LAB organisms: encyclopedia grid (en.html) and organism page (organism.html) */
(function () {
  "use strict";
  var D = window.EXLAB_ORGANISMS || [], X = window.EXLAB;
  if (!X) return;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var IMG = new URL("../imgs/organism/", document.currentScript.src).href;
  var PAGE = new URL("../oraganism/organism.html", document.currentScript.src).href;

  var K = {
    monera: { en: "Monera", ar: "البدائيات", hue: 28 },
    protista: { en: "Protista", ar: "الطلائعيات", hue: 285 },
    fungi: { en: "Fungi", ar: "الفطريات", hue: 8 },
    plantae: { en: "Plantae", ar: "النباتات", hue: 130 },
    animalia: { en: "Animalia", ar: "الحيوانات", hue: 200 }
  };
  var KEYS = ["monera", "protista", "fungi", "plantae", "animalia"];

  X.extend({
    en: {
      enc_eyebrow: "Organisms encyclopedia", enc_title: "EX LAB Search Center",
      enc_sub: "An advanced scientific archive engineered for futuristic biological classification, experimental research systems, and immersive digital exploration.",
      search_ph: "Search by name, group or habitat…", all: "All", none: "No organisms match your search.",
      class_title: "How classification works",
      class_note: "This encyclopedia uses the classic five-kingdom system, which is an educational model. Modern classification separates prokaryotes into Bacteria and Archaea, and treats Protista as a mixed historical group.",
      r_kingdom: "Kingdom", r_phylum: "Phylum", r_class: "Class", r_order: "Order", r_family: "Family", r_genus: "Genus", r_species: "Species",
      quick: "Quick facts", f_group: "Group / form", f_habitat: "Habitat", f_kingdom: "Kingdom", f_sci: "Scientific name",
      importance: "Biological importance", taxonomy: "Taxonomic classification", domain: "Domain",
      tax_note: "The full classification for this organism is being reviewed and will be added soon.",
      related: "More from this kingdom", back: "Back to encyclopedia", prev: "Previous", next: "Next", nf: "This organism was not found."
    },
    ar: {
      enc_eyebrow: "موسوعة الكائنات الحية", enc_title: "مركز بحث إكس لاب",
      enc_sub: "أرشيف علمي متقدّم صُمّم للتصنيف البيولوجي المستقبلي، وأنظمة البحث التجريبي، والاستكشاف الرقمي الغامر.",
      search_ph: "ابحث بالاسم أو المجموعة أو الموطن…", all: "الكل", none: "لا توجد كائنات مطابقة لبحثك.",
      class_title: "كيف يعمل التصنيف",
      class_note: "تستخدم هذه الموسوعة نظام الممالك الخمس الكلاسيكي، وهو نموذج تعليمي. التصنيف الحديث يفصل بدائيات النوى إلى البكتيريا والعتائق، ويعدّ الطلائعيات مجموعة تاريخية غير متجانسة.",
      r_kingdom: "المملكة", r_phylum: "الشعبة", r_class: "الطائفة", r_order: "الرتبة", r_family: "الفصيلة", r_genus: "الجنس", r_species: "النوع",
      quick: "معلومات سريعة", f_group: "المجموعة / الشكل", f_habitat: "الموطن", f_kingdom: "المملكة", f_sci: "الاسم العلمي",
      importance: "الأهمية البيولوجية", taxonomy: "التصنيف العلمي", domain: "النطاق",
      tax_note: "التصنيف الكامل لهذا الكائن قيد المراجعة وسيُضاف قريباً.",
      related: "المزيد من نفس المملكة", back: "العودة إلى الموسوعة", prev: "السابق", next: "التالي", nf: "لم يتم العثور على هذا الكائن."
    }
  });

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function lang() { return X.lang(); }
  // strings used by dynamically rendered content
  var L = {
    en: { all: "All", none: "No organisms match your search.", r_kingdom: "Kingdom", r_phylum: "Phylum", r_class: "Class", r_order: "Order", r_family: "Family", r_genus: "Genus", r_species: "Species",
      quick: "Quick facts", f_group: "Group / form", f_habitat: "Habitat", f_kingdom: "Kingdom", f_sci: "Scientific name", importance: "Biological importance", taxonomy: "Taxonomic classification", domain: "Domain",
      tax_note: "The full classification for this organism is being reviewed and will be added soon.", related: "More from this kingdom", back: "Back to encyclopedia", prev: "Previous", next: "Next", nf: "This organism was not found.", enc: "Encyclopedia",
      n: function (n) { return n + (n === 1 ? " organism" : " organisms"); } },
    ar: { all: "الكل", none: "لا توجد كائنات مطابقة لبحثك.", r_kingdom: "المملكة", r_phylum: "الشعبة", r_class: "الطائفة", r_order: "الرتبة", r_family: "الفصيلة", r_genus: "الجنس", r_species: "النوع",
      quick: "معلومات سريعة", f_group: "المجموعة / الشكل", f_habitat: "الموطن", f_kingdom: "المملكة", f_sci: "الاسم العلمي", importance: "الأهمية البيولوجية", taxonomy: "التصنيف العلمي", domain: "النطاق",
      tax_note: "التصنيف الكامل لهذا الكائن قيد المراجعة وسيُضاف قريباً.", related: "المزيد من نفس المملكة", back: "العودة إلى الموسوعة", prev: "السابق", next: "التالي", nf: "لم يتم العثور على هذا الكائن.", enc: "الموسوعة",
      n: function (n) { return n + " كائن"; } }
  };
  function s(k) { return L[lang()][k]; }

  /* ----- generated art for organisms without a photo ----- */
  var GLYPH = {
    monera: '<rect x="-14" y="-6" width="28" height="12" rx="6"/><path d="M-20 -10l-5 -3M-20 10l-5 3M20 -10l5 -3M20 10l5 3"/>',
    protista: '<circle r="11"/><circle cx="-3" cy="-2" r="3"/><path d="M0 -11v-6M8 -8l4 -5M-8 -8l-4 -5M11 0h6M-11 0h-6M8 8l4 5M-8 8l-4 5M0 11v6"/>',
    fungi: '<path d="M-16 2a16 14 0 0 1 32 0z"/><path d="M-5 2v12h10V2"/>',
    plantae: '<path d="M0 16V-2"/><path d="M0 4C-14 4 -16 -8 -16 -14 -6 -14 0 -8 0 4z"/><path d="M0 8C12 8 14 -2 14 -8 6 -8 0 -2 0 8z"/>',
    animalia: '<ellipse cx="0" cy="7" rx="9" ry="7"/><circle cx="-12" cy="-3" r="3.2"/><circle cx="-4.5" cy="-10" r="3.2"/><circle cx="4.5" cy="-10" r="3.2"/><circle cx="12" cy="-3" r="3.2"/>'
  };
  function hash(str) { var h = 2166136261; for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function rng(seed) { return function () { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; }; }
  function art(o) {
    if (o.img) return '<div class="org-art"><img src="' + IMG + o.img + '" alt="' + esc(o.sci) + '" loading="lazy"></div>';
    var r = rng(hash(o.id)), h = K[o.k].hue, c = "";
    for (var i = 0; i < 10; i++) c += '<circle cx="' + (r() * 100).toFixed(1) + '" cy="' + (r() * 75).toFixed(1) + '" r="' + (3 + r() * 14).toFixed(1) + '" fill="hsl(' + Math.round(h + r() * 50 - 25) + ',80%,60%)" opacity="' + (0.1 + r() * 0.25).toFixed(2) + '"/>';
    return '<div class="org-art"><svg viewBox="0 0 100 75" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + esc(o.sci) + '"><defs><linearGradient id="g-' + o.id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(' + h + ',65%,22%)"/><stop offset="1" stop-color="hsl(' + ((h + 60) % 360) + ',65%,11%)"/></linearGradient></defs><rect width="100" height="75" fill="url(#g-' + o.id + ')"/>' + c +
      '<g transform="translate(50 37.5) scale(1.25)" stroke="hsl(' + h + ',90%,72%)" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + GLYPH[o.k] + "</g></svg></div>";
  }
  function card(o, i) {
    var l = lang(), d = o[l];
    return '<a class="hx-card org-card" style="animation-delay:' + Math.min(i, 14) * 35 + 'ms" href="' + PAGE + "?id=" + o.id + '">' + art(o) +
      '<div class="org-body"><span class="badge k-' + o.k + '">' + K[o.k][l] + '</span><h3 class="sci">' + esc(o.sci) + '</h3><p class="common">' + esc(d.common) + '</p><p class="grp">' + esc(d.group) + "</p></div></a>";
  }
  function norm(x) { return String(x).toLowerCase().replace(/[\u064B-\u0652\u0640]/g, "").replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه"); }

  /* ----- encyclopedia page ----- */
  var grid = $("#encGrid");
  if (grid) {
    var state = { q: "", k: "all" };
    var chips = $("#encChips"), count = $("#encCount"), input = $("#encSearch");
    var renderChips = function () {
      var l = lang(), h = '<button type="button" class="chip' + (state.k === "all" ? " on" : "") + '" data-k="all">' + s("all") + ' <span class="n">' + D.length + "</span></button>";
      KEYS.forEach(function (k) {
        var n = D.filter(function (o) { return o.k === k; }).length;
        h += '<button type="button" class="chip' + (state.k === k ? " on" : "") + '" data-k="' + k + '">' + K[k][l] + ' <span class="n">' + n + "</span></button>";
      });
      chips.innerHTML = h;
    };
    var render = function () {
      var q = norm(state.q.trim());
      var list = D.filter(function (o) {
        if (state.k !== "all" && o.k !== state.k) return false;
        if (!q) return true;
        var hay = norm([o.sci, o.en.common, o.ar.common, o.en.group, o.ar.group, o.en.habitat, o.ar.habitat, K[o.k].en, K[o.k].ar].join(" "));
        return hay.indexOf(q) !== -1;
      });
      grid.innerHTML = list.length ? list.map(card).join("") : '<p class="enc-empty">' + s("none") + "</p>";
      count.textContent = s("n")(list.length);
    };
    var renderRanks = function () {
      var el = $("#rankChain"); if (!el) return;
      el.innerHTML = ["r_kingdom", "r_phylum", "r_class", "r_order", "r_family", "r_genus", "r_species"].map(function (k) { return "<span>" + s(k) + "</span>"; }).join("");
    };
    chips.addEventListener("click", function (e) {
      var b = e.target.closest(".chip"); if (!b) return;
      state.k = b.getAttribute("data-k"); renderChips(); render();
    });
    input.addEventListener("input", function () { state.q = input.value; render(); });
    var all = function () { renderChips(); render(); renderRanks(); };
    window.addEventListener("exlang", all);
    all();
  }

  /* ----- organism page ----- */
  var view = $("#orgView");
  if (view) {
    var draw = function () {
      var id = new URLSearchParams(location.search).get("id");
      var idx = -1; D.forEach(function (o, i) { if (o.id === id) idx = i; });
      var l = lang(), back = new URL("../endcyclopedia/en.html", PAGE).href;
      if (idx < 0) { view.innerHTML = '<div class="org-wrap"><p class="enc-empty">' + s("nf") + '</p><div class="org-nav"><a class="hx-btn hx-btn--primary" href="' + back + '">' + s("back") + "</a></div></div>"; return; }
      var o = D[idx], d = o[l], parts = o.sci.split(" ");
      document.title = o.sci + " — EX LAB";
      var tax;
      if (o.tax) {
        tax = '<dl class="kv">' + o.tax.map(function (r) { var key = r[0] === "Domain" ? s("domain") : s("r_" + r[0].toLowerCase()); return "<dt>" + key + "</dt><dd><i>" + esc(r[1]) + "</i></dd>"; }).join("") + "</dl>";
      } else {
        tax = '<dl class="kv"><dt>' + s("r_kingdom") + "</dt><dd>" + K[o.k][l] + " (" + K[o.k].en + ")</dd><dt>" + s("r_genus") + "</dt><dd><i>" + esc(parts[0]) + "</i></dd><dt>" + s("r_species") + "</dt><dd><i>" + esc(parts[1] || "") + '</i></dd></dl><p class="tax-note">' + s("tax_note") + "</p>";
      }
      var same = D.filter(function (x) { return x.k === o.k && x.id !== o.id; });
      var start = same.findIndex(function (x) { return D.indexOf(x) > idx; }); if (start < 0) start = 0;
      var rel = []; for (var i = 0; i < Math.min(3, same.length); i++) rel.push(same[(start + i) % same.length]);
      var prev = D[(idx + D.length - 1) % D.length], next = D[(idx + 1) % D.length];
      var ar = l === "ar";
      view.innerHTML =
        '<div class="org-wrap"><nav class="crumbs" aria-label="breadcrumb"><a href="' + back + '">' + s("enc") + "</a><i>/</i><span>" + K[o.k][l] + "</span><i>/</i><span><em>" + esc(o.sci) + "</em></span></nav>" +
        '<section class="org-hero">' + art(o) + '<div class="org-info"><span class="badge k-' + o.k + '">' + K[o.k][l] + "</span><h1>" + esc(o.sci) + '</h1><p class="common">' + esc(d.common) + '</p><p class="grp">' + esc(d.group) + "</p></div></section>" +
        '<section class="org-sections">' +
        '<div class="org-box"><h2>' + s("quick") + '</h2><dl class="kv"><dt>' + s("f_sci") + "</dt><dd><i>" + esc(o.sci) + "</i></dd><dt>" + s("f_kingdom") + "</dt><dd>" + K[o.k][l] + "</dd><dt>" + s("f_group") + "</dt><dd>" + esc(d.group) + "</dd><dt>" + s("f_habitat") + "</dt><dd>" + esc(d.habitat) + "</dd></dl></div>" +
        '<div class="org-box"><h2>' + s("importance") + "</h2><p>" + esc(d.importance) + "</p></div>" +
        '<div class="org-box wide"><h2>' + s("taxonomy") + "</h2>" + tax + "</div></section>" +
        '<div class="org-nav"><a class="hx-btn hx-btn--ghost" href="' + PAGE + "?id=" + prev.id + '">' + (ar ? "→ " : "← ") + s("prev") + ' <i>' + esc(prev.sci) + '</i></a><a class="hx-btn hx-btn--primary" href="' + PAGE + "?id=" + next.id + '"><span><i>' + esc(next.sci) + "</i> " + s("next") + (ar ? " ←" : " →") + "</span></a></div>" +
        '<section class="org-rel"><h2>' + s("related") + '</h2><div class="enc-grid">' + rel.map(card).join("") + "</div></section></div>";
    };
    window.addEventListener("exlang", draw);
    draw();
  }
})();
