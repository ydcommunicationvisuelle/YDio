// =========================================================
// ydio — Particle Lattice, Neural Holographic Field, Hub & Form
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

  /* Partículas neurais interativas */
  var cv = document.getElementById('bg');
  var x = cv ? cv.getContext('2d') : null;
  var W = 0, H = 0, pts = [], m = { x: -999, y: -999 };

  function rs(){
    if (!cv || !x) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = innerWidth;
    H = innerHeight;
    cv.width = Math.floor(W * dpr);
    cv.height = Math.floor(H * dpr);
    x.setTransform(dpr, 0, 0, dpr, 0, 0);

    var n = Math.min(115, Math.floor(W * H / 13500));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - .5) * .42,
        vy: (Math.random() - .5) * .42,
        r: 1.1 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2
      });
    }
  }
  rs();
  addEventListener('resize', rs, { passive: true });
  addEventListener('pointermove', function(e){ m.x = e.clientX; m.y = e.clientY; }, { passive: true });
  addEventListener('pointerleave', function(){ m.x = m.y = -999; });

  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  var t = 0;

  function dr(){
    if (!cv || !x) return;
    t += 0.016;
    x.clearRect(0, 0, W, H);

    // Halo de escaneamento ao redor do cursor
    if (m.x > -500 && m.y > -500) {
      var halo = x.createRadialGradient(m.x, m.y, 0, m.x, m.y, 175);
      halo.addColorStop(0, 'rgba(76, 201, 255, 0.14)');
      halo.addColorStop(0.55, 'rgba(124, 92, 255, 0.05)');
      halo.addColorStop(1, 'rgba(4, 6, 14, 0)');
      x.fillStyle = halo;
      x.beginPath();
      x.arc(m.x, m.y, 175, 0, Math.PI * 2);
      x.fill();
    }

    for (var i = 0; i < pts.length; i++) {
      var p = pts[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;

      var dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
      if (d < 165) {
        p.x += dx * .014;
        p.y += dy * .014;
        x.strokeStyle = 'rgba(124, 92, 255,' + (1 - d / 165) * .72 + ')';
        x.lineWidth = 1;
        x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(m.x, m.y); x.stroke();
      }

      var pulse = 0.65 + 0.35 * Math.sin(t * 2.2 + p.phase);
      x.fillStyle = 'rgba(76, 201, 255,' + (0.45 + pulse * 0.45) + ')';
      x.beginPath();
      x.arc(p.x, p.y, p.r * (0.85 + pulse * 0.25), 0, Math.PI * 2);
      x.fill();

      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], a = p.x - q.x, b = p.y - q.y, dd = a * a + b * b;
        if (dd < 13500) {
          x.strokeStyle = 'rgba(76, 201, 255,' + (1 - dd / 13500) * .22 + ')';
          x.lineWidth = 0.8;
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

  // Paletas sutis por expertise para o campo holográfico
  var slideThemes = [
    { a: [76, 201, 255],  b: [124, 92, 255],  tilt: 0.00 }, // Identité
    { a: [56, 189, 248],  b: [59, 130, 246],  tilt: 0.14 }, // Sites Web
    { a: [236, 72, 153],  b: [124, 92, 255],  tilt: -0.12 }, // Réseaux
    { a: [76, 201, 255],  b: [168, 85, 247],  tilt: 0.22 }, // IA
    { a: [34, 211, 238],  b: [99, 102, 241],  tilt: -0.20 }  // VR
  ];

  function updateHoloTheme(idx) {
    var theme = slideThemes[idx] || slideThemes[0];
    window.dispatchEvent(new CustomEvent("ydio:slideChange", { detail: { index: idx, theme: theme } }));
  }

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
    updateHoloTheme(currentSlide);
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

  /* =========================================================
     Neural Holographic Lattice & Volumetric Laser Ribbons
     ========================================================= */
  (function () {
    var canvas = document.getElementById("holo-field");
    if (!canvas) return;
    var ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    var prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isTouch = matchMedia("(hover: none)").matches;

    var width = 0, height = 0, dpr = 1;
    var pointer = { x: 0.5, y: 0.42, tx: 0.5, ty: 0.42 };
    var pulses = [];

    var colorA = [76, 201, 255];
    var colorB = [124, 92, 255];
    var targetA = [76, 201, 255];
    var targetB = [124, 92, 255];
    var tilt = 0, targetTilt = 0;

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = innerWidth;
      height = innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    addEventListener("resize", resize, { passive: true });

    if (!isTouch) {
      addEventListener("pointermove", function (e) {
        pointer.tx = e.clientX / Math.max(width, 1);
        pointer.ty = e.clientY / Math.max(height, 1);
      }, { passive: true });

      addEventListener("pointerdown", function (e) {
        pulses.push({
          x: e.clientX,
          y: e.clientY,
          r: 8,
          alpha: 0.75
        });
        if (pulses.length > 5) pulses.shift();
      }, { passive: true });
    }

    window.addEventListener("ydio:slideChange", function (e) {
      if (!e.detail || !e.detail.theme) return;
      targetA = e.detail.theme.a;
      targetB = e.detail.theme.b;
      targetTilt = e.detail.theme.tilt;
    });

    function lerp(a, b, t) { return a + (b - a) * t; }

    var time = 0;
    var last = 0;
    var interval = 1000 / 45;
    var raf = null;

    function drawRibbons(t) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      for (var r = 0; r < 3; r++) {
        var grad = ctx.createLinearGradient(0, height * (0.15 + r * 0.22), width, height * (0.55 + r * 0.14));
        var aStr = "rgba(" + Math.round(colorA[0]) + "," + Math.round(colorA[1]) + "," + Math.round(colorA[2]) + ",";
        var bStr = "rgba(" + Math.round(colorB[0]) + "," + Math.round(colorB[1]) + "," + Math.round(colorB[2]) + ",";

        grad.addColorStop(0, aStr + "0)");
        grad.addColorStop(0.35, aStr + (0.09 - r * 0.02) + ")");
        grad.addColorStop(0.68, bStr + (0.11 - r * 0.02) + ")");
        grad.addColorStop(1, bStr + "0)");

        ctx.beginPath();
        var steps = 48;
        var baseY = height * (0.28 + r * 0.19) + (pointer.y - 0.5) * 90;

        for (var i = 0; i <= steps; i++) {
          var u = i / steps;
          var x = u * width;
          var wave =
            Math.sin(u * 5.2 + t * (0.7 + r * 0.25) + r * 1.7) * (36 + r * 12) +
            Math.cos(u * 10.5 - t * 0.45) * 14 +
            (u - pointer.x) * tilt * 240;
          var y = baseY + wave;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2 + r * 1.1;
        ctx.shadowColor = "rgba(" + Math.round(colorA[0]) + "," + Math.round(colorA[1]) + "," + Math.round(colorA[2]) + ",0.55)";
        ctx.shadowBlur = 22;
        ctx.stroke();
      }
      ctx.restore();
    }

    function drawTopographicGrid(t) {
      var horizonY = height * 0.56 + (pointer.y - 0.5) * 55;
      var cols = 28;
      var rows = 15;
      var px = (pointer.x - 0.5) * width * 0.32;

      ctx.save();
      ctx.globalCompositeOperation = "lighter";

      var rowsData = [];
      for (var row = 0; row < rows; row++) {
        var depth = row / (rows - 1); // 0 = horizonte, 1 = frente
        var persp = Math.pow(depth, 1.85);
        var y = horizonY + persp * (height - horizonY + 90);
        var spread = lerp(0.42, 1.48, persp);
        var ptsRow = [];

        for (var col = 0; col <= cols; col++) {
          var u = (col / cols) - 0.5;
          var x = width * 0.5 + u * width * spread + px * (0.25 + persp * 0.85);

          // Ondulação topográfica tipo radar / malha neural
          var ridge =
            Math.sin(u * 9.5 + t * 1.15 + row * 0.42) * 14 +
            Math.cos(u * 4.2 - t * 0.7 - row * 0.6) * 20;

          // Elevação reativa ao cursor
          var dx = x - pointer.x * width;
          var dy = y - pointer.y * height;
          var dist = Math.hypot(dx, dy);
          var lift = Math.exp(-(dist * dist) / (2 * 190 * 190)) * -44;

          ptsRow.push({
            x: x,
            y: y + ridge * persp + lift * (0.35 + persp * 0.65),
            glow: Math.max(0, 1 - dist / 240)
          });
        }
        rowsData.push({ pts: ptsRow, alpha: 0.04 + persp * 0.22 });
      }

      // Linhas horizontais
      for (var rIdx = 0; rIdx < rowsData.length; rIdx++) {
        var rd = rowsData[rIdx];
        ctx.beginPath();
        for (var cIdx = 0; cIdx < rd.pts.length; cIdx++) {
          var pt = rd.pts[cIdx];
          if (cIdx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.strokeStyle = "rgba(" + Math.round(colorA[0]) + "," + Math.round(colorA[1]) + "," + Math.round(colorA[2]) + "," + rd.alpha.toFixed(3) + ")";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Linhas longitudinais (colunas)
      for (var col2 = 0; col2 <= cols; col2 += 2) {
        ctx.beginPath();
        for (var row2 = 0; row2 < rowsData.length; row2++) {
          var pt2 = rowsData[row2].pts[col2];
          if (row2 === 0) ctx.moveTo(pt2.x, pt2.y);
          else ctx.lineTo(pt2.x, pt2.y);
        }
        ctx.strokeStyle = "rgba(" + Math.round(colorB[0]) + "," + Math.round(colorB[1]) + "," + Math.round(colorB[2]) + ",0.12)";
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      // Nós iluminados perto do cursor
      for (var r3 = 2; r3 < rowsData.length; r3 += 2) {
        var rowPts = rowsData[r3].pts;
        for (var c3 = 0; c3 < rowPts.length; c3 += 2) {
          var node = rowPts[c3];
          if (node.glow > 0.15) {
            ctx.fillStyle = "rgba(255, 255, 255," + (node.glow * 0.7).toFixed(2) + ")";
            ctx.beginPath();
            ctx.arc(node.x, node.y, 1.3 + node.glow * 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Scanline horizontal sutil
      var scanY = ((t * 95) % (height + 120)) - 60;
      var scanGrad = ctx.createLinearGradient(0, scanY - 26, 0, scanY + 26);
      scanGrad.addColorStop(0, "rgba(76, 201, 255, 0)");
      scanGrad.addColorStop(0.5, "rgba(76, 201, 255, 0.13)");
      scanGrad.addColorStop(1, "rgba(76, 201, 255, 0)");
      ctx.fillStyle = scanGrad;
      ctx.fillRect(0, scanY - 26, width, 52);

      // Ondas de pulso ao clicar
      for (var pIdx = pulses.length - 1; pIdx >= 0; pIdx--) {
        var pulse = pulses[pIdx];
        pulse.r += 7.5;
        pulse.alpha *= 0.955;
        if (pulse.alpha < 0.02) {
          pulses.splice(pIdx, 1);
          continue;
        }
        ctx.strokeStyle = "rgba(" + Math.round(colorA[0]) + "," + Math.round(colorA[1]) + "," + Math.round(colorA[2]) + "," + pulse.alpha.toFixed(2) + ")";
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(pulse.x, pulse.y, pulse.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.restore();
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      drawRibbons(time);
      drawTopographicGrid(time);
    }

    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (document.hidden) return;
      if (now - last < interval) return;
      last = now;

      pointer.x = lerp(pointer.x, pointer.tx, 0.07);
      pointer.y = lerp(pointer.y, pointer.ty, 0.07);
      tilt = lerp(tilt, targetTilt, 0.06);

      for (var i = 0; i < 3; i++) {
        colorA[i] = lerp(colorA[i], targetA[i], 0.04);
        colorB[i] = lerp(colorB[i], targetB[i], 0.04);
      }

      if (!prefersReduced) time += 0.022;
      render();
    }

    render();
    if (!prefersReduced) raf = requestAnimationFrame(loop);

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && !prefersReduced && !raf) {
        last = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
  })();
});
