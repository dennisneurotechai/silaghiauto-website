/* Silaghi Auto — interactions (no framework) */
(function () {
  "use strict";
  var WA = "https://wa.me/40773846052";

  /* =====================================================================
     CONFIGURARE TRIMITERE LEAD-URI PE EMAIL
     ---------------------------------------------------------------------
     1. Intra pe https://web3forms.com/  ->  "Create Access Key"
     2. Introdu adresa: silaghiauto@yahoo.com  (acolo ajung lead-urile)
     3. Confirma emailul primit de la Web3Forms
     4. Copiaza cheia primita si pune-o mai jos, intre ghilimele.
     Pana atunci, formularul deschide direct WhatsApp (ca acum).
     Cheia NU este secreta - e publica prin design si legata de email.
     ===================================================================== */
  var WEB3FORMS_KEY = "d13374c4-2ff2-4e8f-8e8b-58203b5627f4";


  /* ---------- sticky nav ---------- */
  var nav = document.querySelector(".nav");
  if (nav) {
    var onScroll = function () {
      nav.classList.toggle("is-stuck", window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- mobile nav ---------- */
  var mnav = document.getElementById("mnav");
  var openBtn = document.querySelector(".nav__burger");
  var closeBtn = document.querySelector(".mnav__close");
  function setMenu(open) {
    if (!mnav) return;
    mnav.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  if (mnav) {
    mnav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") setMenu(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });

  /* ---------- smooth scroll to anchors (cross-page safe) ---------- */
  function scrollToId(id) {
    var el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      return true;
    }
    return false;
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="/#"], a[href^="#"]');
    if (!a) return;
    var hash = a.getAttribute("href").split("#")[1];
    if (!hash) return;
    if (document.getElementById(hash)) {
      e.preventDefault();
      setMenu(false);
      scrollToId(hash);
      history.replaceState(null, "", "#" + hash);
    }
  });
  if (location.hash) {
    setTimeout(function () { scrollToId(location.hash.slice(1)); }, 60);
  }

  /* ---------- fleet carousels ---------- */
  document.querySelectorAll("[data-carousel]").forEach(function (root) {
    var slides = Array.prototype.slice.call(root.querySelectorAll("[data-slide]"));
    var dots = Array.prototype.slice.call(root.querySelectorAll("[data-dot]"));
    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    if (!slides.length) return;
    var i = 0;
    function show(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.hidden = k !== i; });
      dots.forEach(function (d, k) { d.setAttribute("aria-current", k === i ? "true" : "false"); });
    }
    if (prev) prev.addEventListener("click", function () { show(i - 1); });
    if (next) next.addEventListener("click", function () { show(i + 1); });
    dots.forEach(function (d, k) { d.addEventListener("click", function () { show(k); }); });
    /* swipe */
    var x0 = null;
    root.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (x0 === null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 46) show(dx < 0 ? i + 1 : i - 1);
      x0 = null;
    }, { passive: true });
    show(0);
  });

  /* ---------- onboarding wizard ---------- */
  var wiz = document.getElementById("wizard");
  if (wiz) {
    var LABELS = {
      B: "Categoria B — Auto",
      A: "Categoria A — Moto",
      B125: "B125 — 125cmc, fără examen"
    };
    var state = { cat: "", name: "", phone: "" };
    var step = 1;
    var TOTAL = 4;
    var fill = wiz.querySelector(".wiz__fill");
    var steps = Array.prototype.slice.call(wiz.querySelectorAll(".wiz__step"));
    var okBox = wiz.querySelector(".ok");

    function render() {
      steps.forEach(function (s) {
        s.classList.toggle("is-active", Number(s.dataset.step) === step);
      });
      if (fill) fill.style.width = (step / TOTAL) * 100 + "%";
      var sc = wiz.querySelector("[data-sum-cat]");
      var sn = wiz.querySelector("[data-sum-name]");
      var sp = wiz.querySelector("[data-sum-phone]");
      if (sc) sc.textContent = LABELS[state.cat] || "-";
      if (sn) sn.textContent = state.name || "-";
      if (sp) sp.textContent = state.phone || "-";
    }

    wiz.querySelectorAll("[data-cat]").forEach(function (b) {
      b.addEventListener("click", function () {
        state.cat = b.dataset.cat;
        wiz.querySelectorAll("[data-cat]").forEach(function (o) {
          o.setAttribute("aria-pressed", o === b ? "true" : "false");
        });
        step = 2;
        render();
      });
    });

    wiz.querySelectorAll("[data-next-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        var err = wiz.querySelector('[data-err="' + step + '"]');
        if (step === 2) {
          var nv = (wiz.querySelector("#w-name").value || "").trim();
          if (nv.length < 2) { if (err) err.classList.add("is-on"); return; }
          state.name = nv;
        }
        if (step === 3) {
          var pv = (wiz.querySelector("#w-phone").value || "").trim();
          if (!/^[0-9+\s().-]{9,}$/.test(pv)) { if (err) err.classList.add("is-on"); return; }
          state.phone = pv;
        }
        if (err) err.classList.remove("is-on");
        step = Math.min(step + 1, TOTAL);
        render();
      });
    });

    wiz.querySelectorAll("[data-prev-step]").forEach(function (b) {
      b.addEventListener("click", function () { step = Math.max(step - 1, 1); render(); });
    });

    var submit = wiz.querySelector("[data-submit]");

    function buildMessage() {
      return "Bună ziua! Vreau să mă înscriu la Silaghi Auto.\n\n" +
        "Categorie: " + (LABELS[state.cat] || "-") + "\n" +
        "Nume: " + state.name + "\n" +
        "Telefon: " + state.phone + "\n\n" +
        "Aștept detalii despre următorii pași. Mulțumesc!";
    }
    function waLink() { return WA + "?text=" + encodeURIComponent(buildMessage()); }

    function showSuccess(emailSent) {
      steps.forEach(function (s) { s.classList.remove("is-active"); });
      if (okBox) {
        var note = okBox.querySelector("[data-ok-note]");
        var walink = okBox.querySelector("[data-ok-wa]");
        if (note) {
          note.textContent = emailSent
            ? "Ți-am deschis WhatsApp cu mesajul completat — trimite-l ca să confirmăm înscrierea."
            : "Continuă pe WhatsApp ca să finalizăm înscrierea.";
        }
        if (walink) { walink.href = waLink(); walink.hidden = false; }
        okBox.classList.add("is-on");
      }
      if (fill) fill.style.width = "100%";
    }

    if (submit) {
      submit.addEventListener("click", function () {
        var hp = wiz.querySelector("#w-company");
        if (hp && hp.value) { return; }   /* honeypot: bot detectat */

        /* WhatsApp se deschide IMEDIAT, in gestul utilizatorului,
           altfel browserul l-ar bloca ca pop-up dupa raspunsul fetch. */
        window.open(waLink(), "_blank", "noopener");

        if (!WEB3FORMS_KEY) { showSuccess(false); return; }

        showSuccess(true);
        fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: "Cerere înscriere - " + (LABELS[state.cat] || "necunoscut") + " - " + state.name,
            from_name: "Site Silaghi Auto",
            Categorie: LABELS[state.cat] || "-",
            Nume: state.name,
            Telefon: state.phone,
            Trimis_de_pe: location.href
          })
        }).catch(function () { /* emailul a esuat, dar WhatsApp e deja deschis */ });
      });
    }

    var reset = wiz.querySelector("[data-reset]");
    if (reset) {
      reset.addEventListener("click", function () {
        state = { cat: "", name: "", phone: "" };
        step = 1;
        wiz.querySelectorAll("input").forEach(function (i2) { i2.value = ""; });
        wiz.querySelectorAll("[data-cat]").forEach(function (o) { o.setAttribute("aria-pressed", "false"); });
        if (okBox) okBox.classList.remove("is-on");
        render();
      });
    }

    /* preselect from pricing buttons */
    window.addEventListener("sa:pick-category", function (e) {
      var cat = e.detail;
      var btn = wiz.querySelector('[data-cat="' + cat + '"]');
      if (btn) btn.click();
      var host = document.getElementById("contact");
      if (host) host.scrollIntoView({ behavior: "smooth", block: "start" });
      wiz.style.transition = "box-shadow .4s ease";
      wiz.style.boxShadow = "0 0 0 3px rgba(36,162,144,.45)";
      setTimeout(function () { wiz.style.boxShadow = ""; }, 1400);
    });

    render();
  }

  /* pricing buttons -> wizard (works on home; elsewhere go home with hash) */
  document.querySelectorAll("[data-pick]").forEach(function (b) {
    b.addEventListener("click", function () {
      var cat = b.dataset.pick;
      if (document.getElementById("wizard")) {
        window.dispatchEvent(new CustomEvent("sa:pick-category", { detail: cat }));
      } else {
        location.href = "/?cat=" + encodeURIComponent(cat) + "#contact";
      }
    });
  });

  /* handle ?cat= on load */
  var qp = new URLSearchParams(location.search).get("cat");
  if (qp && document.getElementById("wizard")) {
    setTimeout(function () {
      window.dispatchEvent(new CustomEvent("sa:pick-category", { detail: qp }));
    }, 250);
  }
})();

/* scroll reveal */
(function(){
  var els = document.querySelectorAll(".rv");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(function(e){ e.classList.add("in"); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
  els.forEach(function(e, i){ e.style.transitionDelay = (Math.min(i % 4, 3) * 70) + "ms"; io.observe(e); });
})();
