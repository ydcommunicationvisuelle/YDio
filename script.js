// =========================================================
// ydio — Soft-Light Parallax BG, Hub, Form & Contact Particles
// =========================================================
(function(){
  var root = document.documentElement;
  var bar = document.getElementById('bar');
  var navbar = document.getElementById('navbar');

  addEventListener('scroll', function(){
    var y = scrollY;
    root.style.setProperty('--sy', y);
    if (bar) {
      var h = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    }
    if (navbar) {
      if (y > 40) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  /* Fundo minimalista de luz suave com parallax (manchas maiores e movimento bem sutil) */
  var bg = document.getElementById('bg');
  if (bg) {
    var W = innerWidth, H = innerHeight, tick = 0;
    var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    /* cor (r,g,b), opacidade, tamanho relativo, posição x/y (0–1), velocidade do parallax */
    var D = [
      ['42,82,152', 0.52, 1.55, 0.12, 0.18, 0.10],
      ['124,92,255', 0.38, 1.45, 0.84, 0.45, 0.18],
      ['31,168,201', 0.22, 1.30, 0.32, 0.78, 0.07],
      ['80,60,200', 0.34, 1.65, 0.88, 0.90, 0.14],
      ['42,82,152', 0.38, 1.35, 0.08, 0.62, 0.22]
    ];
    var O = [];

    D.forEach(function(d, i){
      var e = document.createElement('div');
      e.className = 'o';
      e.innerHTML = '<i style="background:radial-gradient(circle,rgba(' + d[0] + ',' + d[1] + ') 0,rgba(' + d[0] + ',' + (d[1] * 0.4) + ') 35%,rgba(' + d[0] + ',0) 70%);animation-duration:' + (28 + i * 5) + 's;animation-delay:-' + (i * 6) + 's"></i>';
      bg.appendChild(e);
      O.push({ e: e, d: d });
    });

    function size(){
      W = innerWidth; H = innerHeight;
      var base = W < 700 ? W * 1.55 : Math.max(760, W * 0.68);
      O.forEach(function(o){
        o.s = base * o.d[2];
        o.e.style.width = o.e.style.height = o.s + 'px';
      });
      move();
    }

    function move(){
      tick = 0;
      var y = scrollY;
      O.forEach(function(o){
        var r = H + o.s;
        var py = (((o.d[4] * H - o.s / 2) - y * o.d[5]) % r + r) % r - o.s * 0.5;
        var px = o.d[3] * W - o.s / 2 + Math.sin(y * 0.0006 + o.d[5] * 9) * (W < 700 ? 10 : 22);
        o.e.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
      });
    }

    addEventListener('scroll', function(){
      if (!tick && !still) { tick = 1; requestAnimationFrame(move); }
    }, { passive: true });
    addEventListener('resize', function(){
      if (innerWidth !== W) size();
    }, { passive: true });
    size();
  }
})();

document.addEventListener("DOMContentLoaded", function(){
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Mobile Menu Toggle */
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function(){ navLinks.classList.toggle("open"); });
    navLinks.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){ navLinks.classList.remove("open"); });
    });
  }

  /* Horizontal Hub Controller (Desktop) */
  var track = document.getElementById("hub-track");
  var tabs = document.querySelectorAll(".hub-tab");
  var dots = document.querySelectorAll(".dot-ind");
  var prevBtn = document.getElementById("hub-prev");
  var nextBtn = document.getElementById("hub-next");
  var navSlideLinks = document.querySelectorAll(".nav-links a[data-slide]");
  var currentSlide = 0;
  var totalSlides = 5;

  function goToSlide(idx, scrollIntoView) {
    currentSlide = (idx + totalSlides) % totalSlides;
    if (track && window.innerWidth > 900) {
      track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
    }
    tabs.forEach(function(t, i){
      t.classList.toggle("is-active", i === currentSlide);
      t.setAttribute("aria-selected", i === currentSlide ? "true" : "false");
    });
    dots.forEach(function(d, i){
      d.classList.toggle("is-active", i === currentSlide);
    });
    if (scrollIntoView) {
      var hub = document.getElementById("expertises");
      if (hub) hub.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  tabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      goToSlide(parseInt(tab.getAttribute("data-slide"), 10), true);
    });
  });

  dots.forEach(function(dot){
    dot.addEventListener("click", function(){
      goToSlide(parseInt(dot.getAttribute("data-slide"), 10), false);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", function(){ goToSlide(currentSlide - 1, false); });
  if (nextBtn) nextBtn.addEventListener("click", function(){ goToSlide(currentSlide + 1, false); });

  navSlideLinks.forEach(function(link){
    link.addEventListener("click", function(e){
      if (window.innerWidth > 900) {
        e.preventDefault();
        goToSlide(parseInt(link.getAttribute("data-slide"), 10), true);
      }
    });
  });

  window.addEventListener("resize", function(){
    if (track) {
      if (window.innerWidth > 900) {
        track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
      } else {
        track.style.transform = "none";
      }
    }
  });

  /* Scroll Reveal */
  var revealElements = document.querySelectorAll(".reveal-up, .reveal-scale");
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.14, rootMargin: "0px 0px -30px 0px" });
  revealElements.forEach(function(el){ observer.observe(el); });

  /* Contact Form Handler (Formspree) */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");

  if (form) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "Envoi en cours...";
      submitBtn.disabled = true;

      try {
        var rawAction = form.getAttribute("action") || "";
        var match = rawAction.match(/https?:\/\/[^\s)\]]+/);
        var endpoint = match ? match[0] : "https://formspree.io/f/xwlbrqkq";
        var formData = new FormData(form);

        var response = await fetch(endpoint, {
          method: "POST",
          headers: {
            "Accept": "application/json"
          },
          body: formData
        });

        var data = await response.json().catch(function() { return {}; });

        if (response.ok) {
          statusEl.classList.add("success");
          statusEl.textContent = "Merci ! Votre message a bien été envoyé.";
          form.reset();
        } else {
          var apiError = (data && Array.isArray(data.errors) && data.errors.length)
            ? data.errors.map(function(errItem) { return errItem.message; }).join(" ")
            : (data && data.error ? data.error : "Erreur lors de l'envoi.");
          throw new Error(apiError);
        }
      } catch (err) {
        statusEl.classList.add("error");
        statusEl.textContent = (err && err.message)
          ? err.message + " — Vous pouvez aussi écrire à contact@ygordiogenes.com"
          : "Une erreur est survenue. Vous pouvez aussi écrire à contact@ygordiogenes.com";
      } finally {
        submitBtn.disabled = false;
      }
    });
  }

  /* Partículas conectadas APENAS dentro do card de Contact */
  (function(){
    var card = document.querySelector(".contact-card");
    var cv = document.getElementById("contact-particles");
    if (!card || !cv) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;

    var W = 0, H = 0, pts = [];
    var pointer = { x: -999, y: -999 };
    var still = matchMedia("(prefers-reduced-motion:reduce)").matches;

    function resize(){
      var rect = card.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      W = Math.max(1, Math.floor(rect.width));
      H = Math.max(1, Math.floor(rect.height));
      cv.width = Math.floor(W * dpr);
      cv.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var n = Math.min(55, Math.max(18, Math.floor((W * H) / 14000)));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45
        });
      }
    }

    resize();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(card);
    } else {
      addEventListener("resize", resize, { passive: true });
    }

    card.addEventListener("pointermove", function(e){
      var rect = card.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }, { passive: true });

    card.addEventListener("pointerleave", function(){
      pointer.x = -999;
      pointer.y = -999;
    });

    function draw(){
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;

        var dx = pointer.x - p.x, dy = pointer.y - p.y, d = Math.hypot(dx, dy);
        if (d < 130) {
          p.x += dx * 0.012;
          p.y += dy * 0.012;
          ctx.strokeStyle = "rgba(124,92,255," + (1 - d / 130) * 0.65 + ")";
          ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }

        ctx.fillStyle = "rgba(76,201,255,0.82)";
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2); ctx.fill();

        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], a = p.x - q.x, b = p.y - q.y, dd = a * a + b * b;
          if (dd < 11000) {
            ctx.strokeStyle = "rgba(76,201,255," + (1 - dd / 11000) * 0.24 + ")";
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
          }
        }
      }
      if (!still) requestAnimationFrame(draw);
    }
    draw();
  })();
});
