// =========================================================
// ydio — Global Particle Background, Studio Caustics, Hub & Form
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

  /* Partículas interativas */
  var cv = document.getElementById('bg');
  var x = cv ? cv.getContext('2d') : null;
  var W = 0, H = 0, pts = [], m = { x: -999, y: -999 };

  function rs(){
    if (!cv || !x) return;
    W = cv.width = innerWidth;
    H = cv.height = innerHeight;
    var n = Math.min(110, Math.floor(W * H / 14000));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - .5) * .45,
        vy: (Math.random() - .5) * .45
      });
    }
  }
  rs();
  addEventListener('resize', rs);
  addEventListener('pointermove', function(e){ m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  addEventListener('pointerleave', function(){ m.x = m.y = -999; });

  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function dr(){
    if (!cv || !x) return;
    x.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      var dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
      if (d < 150) {
        p.x += dx * .012;
        p.y += dy * .012;
        x.strokeStyle = 'rgba(124,92,255,' + (1 - d / 150) * .7 + ')';
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(m.x, m.y); x.stroke();
      }
      x.fillStyle = 'rgba(76,201,255,.8)';
      x.beginPath(); x.arc(p.x, p.y, 1.6, 0, 6.3); x.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], a = p.x - q.x, b = p.y - q.y, dd = a * a + b * b;
        if (dd < 13000) {
          x.strokeStyle = 'rgba(76,201,255,' + (1 - dd / 13000) * .22 + ')';
          x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke();
        }
      }
    }
    if (!still) requestAnimationFrame(dr);
  }
  dr();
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

  /* Contact Form Handler */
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

  /* Novo BG — Studio Caustics */
  (function () {
    var canvas = document.getElementById("studio-caustics");
    if (!canvas) return;

    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isTouch = window.matchMedia("(hover: none)").matches;

    var width = 0;
    var height = 0;
    var dpr = 1;
    var pointer = { x: 0.5, y: 0.35, tx: 0.5, ty: 0.35 };

    var cols = 72;
    var rows = 44;
    var offCanvas = document.createElement("canvas");
    offCanvas.width = cols;
    offCanvas.height = rows;
    var offCtx = offCanvas.getContext("2d");

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var ratio = width / Math.max(height, 1);
      cols = Math.max(48, Math.min(92, Math.round(72 * Math.sqrt(ratio))));
      rows = Math.max(34, Math.min(72, Math.round(cols / ratio)));
      offCanvas.width = cols;
      offCanvas.height = rows;
    }

    resize();
    window.addEventListener("resize", resize, { passive: true });

    if (!isTouch) {
      window.addEventListener("pointermove", function (e) {
        pointer.tx = e.clientX / Math.max(width, 1);
        pointer.ty = e.clientY / Math.max(height, 1);
      }, { passive: true });
    }

    var lastTime = 0;
    var elapsed = 0;
    var targetInterval = 1000 / 30;
    var rafId = null;

    function renderCaustics(t) {
      var img = offCtx.createImageData(cols, rows);
      var data = img.data;

      var shiftX = (pointer.x - 0.5) * 1.3;
      var shiftY = (pointer.y - 0.5) * 1.3;

      for (var y = 0; y < rows; y++) {
        var ny = (y / rows) * 2 - 1;
        for (var x = 0; x < cols; x++) {
          var nx = (x / cols) * 2 - 1;

          var w1 = Math.sin((nx * 3.1 + shiftX) + t * 0.55 + Math.cos(ny * 2.6 - t * 0.35));
          var w2 = Math.cos((ny * 3.4 - shiftY) - t * 0.42 + Math.sin(nx * 2.9 + t * 0.48));
          var w3 = Math.sin(((nx + ny) * 2.3) + t * 0.3);

          var ridge = 1 - Math.abs((w1 + w2 + w3) / 3);
          var caustic = Math.pow(Math.max(0, ridge), 3.6);

          var dist = Math.hypot(nx - shiftX * 0.35, ny - shiftY * 0.35);
          var falloff = Math.max(0, 1 - dist * 0.65);
          var intensity = caustic * falloff;

          var idx = (y * cols + x) * 4;
          data[idx]     = Math.min(255, Math.round(124 + intensity * 120));
          data[idx + 1] = Math.min(255, Math.round(180 + intensity * 75));
          data[idx + 2] = Math.min(255, Math.round(255));
          data[idx + 3] = Math.min(255, Math.round(intensity * 210));
        }
      }

      offCtx.putImageData(img, 0, 0);

      ctx.clearRect(0, 0, width, height);

      // Camada principal suavizada (sem depender apenas de ctx.filter em offscreen)
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.68;
      ctx.drawImage(offCanvas, 0, 0, width, height);
      ctx.restore();

      // Segunda camada difusa para efeito de vidro/estúdio
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.35;
      ctx.filter = "blur(14px)";
      ctx.drawImage(offCanvas, 0, 0, width, height);
      ctx.restore();

      // Softbox / feixe principal de estúdio
      var lx = pointer.x * width;
      var ly = pointer.y * height;
      var radius = Math.max(width, height) * 0.68;

      var grad = ctx.createRadialGradient(lx, ly, 16, lx, ly, radius);
      grad.addColorStop(0, "rgba(76, 201, 255, 0.22)");
      grad.addColorStop(0.4, "rgba(124, 92, 255, 0.12)");
      grad.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    function loop(now) {
      rafId = requestAnimationFrame(loop);
      if (document.hidden) return;

      if (now - lastTime < targetInterval) return;
      var dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      pointer.x += (pointer.tx - pointer.x) * 0.05;
      pointer.y += (pointer.ty - pointer.y) * 0.05;

      if (!prefersReduced) {
        elapsed += dt;
      }

      renderCaustics(elapsed);
    }

    renderCaustics(0);

    if (!prefersReduced) {
      rafId = requestAnimationFrame(loop);
    }

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !prefersReduced && !rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    });
  })();
});
