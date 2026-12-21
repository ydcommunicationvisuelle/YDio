// =========================================================
// ydio — 3D Wireframe Symbols BG, Hub, Form & Contact Particles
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

  /* Fundo 3D de símbolos em linhas finas reativos ao scroll e ao cursor */
  var cv = document.getElementById('bg');
  var c = cv ? cv.getContext('2d') : null;
  var W = 0, H = 0, dpr = 1, objs = [], docH = 0, SY = scrollY, last = SY, spin = 0, mx = 0.5, my = 0.5, t = 0, lastW = 0;
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches, PI = Math.PI;

  function arc(cx, cy, r, a, b, n){
    var o = [];
    for (var i = 0; i <= n; i++) {
      var g = a + (b - a) * i / n;
      o.push([cx + Math.cos(g) * r, cy + Math.sin(g) * r, 0]);
    }
    return o;
  }

  var S = {};
  (function(){
    // 1. Balão de conversa
    var r = 0.28;
    var p = [].concat(
      arc(-1 + r, -0.7 + r, r, PI, 1.5 * PI, 6),
      arc(1 - r, -0.7 + r, r, 1.5 * PI, 2 * PI, 6),
      arc(1 - r, 0.7 - r, r, 0, 0.5 * PI, 6)
    );
    p.push([0, 0.7, 0], [-0.55, 1.15, 0], [-0.45, 0.7, 0]);
    p = p.concat(arc(-1 + r, 0.7 - r, r, 0.5 * PI, PI, 6));
    p.push(p[0]);
    S.balao = [
      p.map(function(q){ return [q[0] * 0.9, q[1] * 0.9 - 0.1, 0]; }),
      arc(-0.32, -0.1, 0.06, 0, 2 * PI, 8),
      arc(0, -0.1, 0.06, 0, 2 * PI, 8),
      arc(0.32, -0.1, 0.06, 0, 2 * PI, 8)
    ];

    // 2. Cursor do mouse
    S.cursor = [[
      [-0.4, -0.7, 0], [-0.4, 0.6, 0], [-0.1, 0.3, 0],
      [0.15, 0.8, 0], [0.35, 0.7, 0], [0.1, 0.2, 0],
      [0.5, 0.2, 0], [-0.4, -0.7, 0]
    ]];

    // 3. Óculos de Realidade Virtual (VR)
    var visor = [
      [-0.95, -0.32, 0.12], [0.95, -0.32, 0.12],
      [0.88, 0.38, 0.22], [0.24, 0.38, 0.16],
      [0.08, 0.14, 0.12], [-0.08, 0.14, 0.12],
      [-0.24, 0.38, 0.16], [-0.88, 0.38, 0.22],
      [-0.95, -0.32, 0.12]
    ];
    var strapL = [[-0.95, -0.12, 0.12], [-1.15, -0.16, -0.45]];
    var strapR = [[0.95, -0.12, 0.12], [1.15, -0.16, -0.45]];
    S.vr = [visor, strapL, strapR, arc(-0.46, 0.03, 0.18, 0, 2 * PI, 14), arc(0.46, 0.03, 0.18, 0, 2 * PI, 14)];

    // 4. Criação de sites (janela web + grid)
    var frame = [
      [-0.85, -0.68, 0.08], [0.85, -0.68, 0.08],
      [0.85, 0.68, 0.08], [-0.85, 0.68, 0.08], [-0.85, -0.68, 0.08]
    ];
    var topBar = [[-0.85, -0.42, 0.08], [0.85, -0.42, 0.08]];
    var sideCol = [[-0.32, -0.42, 0.08], [-0.32, 0.68, 0.08]];
    var heroBox = [[-0.14, -0.22, 0.08], [0.66, -0.22, 0.08], [0.66, 0.14, 0.08], [-0.14, 0.14, 0.08], [-0.14, -0.22, 0.08]];
    var lineA = [[-0.14, 0.34, 0.08], [0.66, 0.34, 0.08]];
    var lineB = [[-0.14, 0.5, 0.08], [0.42, 0.5, 0.08]];
    S.web = [frame, topBar, sideCol, heroBox, lineA, lineB];

    // 5. Redes sociais (nó central + satélites conectados)
    var hubs = [
      [0, 0, 0.12],
      [-0.78, -0.48, -0.05],
      [0.82, -0.42, 0.08],
      [-0.68, 0.62, 0.1],
      [0.74, 0.58, -0.08]
    ];
    var edges = hubs.slice(1).map(function(h){ return [hubs[0], h]; });
    var rings = hubs.map(function(h, idx){
      var rad = idx === 0 ? 0.24 : 0.15;
      return arc(h[0], h[1], rad, 0, 2 * PI, 14).map(function(pt){ return [pt[0], pt[1], h[2]]; });
    });
    S.social = edges.concat(rings);

    // 6. Crescimento (eixo + linha ascendente + seta)
    var axis = [[-0.78, -0.72, 0], [-0.78, 0.72, 0], [0.82, 0.72, 0]];
    var trend = [
      [-0.66, 0.54, 0.08],
      [-0.24, 0.16, 0.12],
      [0.12, 0.28, 0.06],
      [0.74, -0.58, 0.16]
    ];
    var arrow = [
      [0.36, -0.56, 0.16],
      [0.74, -0.58, 0.16],
      [0.72, -0.2, 0.16]
    ];
    S.crescimento = [axis, trend, arrow];
  })();

  var flat = { balao: 1, cursor: 1, web: 1, crescimento: 1 };
  var kinds = ['balao', 'cursor', 'vr', 'web', 'social', 'crescimento'];

  function rnd(s){
    return function(){
      s |= 0; s = s + 0x6D2B79F5 | 0;
      var t = Math.imul(s ^ s >>> 15, 1 | s);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  function build(){
    if (!cv || !c) return;
    docH = Math.max(document.documentElement.scrollHeight, H);
    var mob = W < 700, R = rnd(7), n = Math.round(((docH - H) / H + 1) * (mob ? 4 : 5.5));
    n = Math.max(6, Math.min(44, n));
    objs = [];
    for (var i = 0; i < n; i++) {
      var z = R(), edge = R() < 0.7, x = mob ? R() : (edge ? (R() < 0.5 ? R() * 0.25 : 0.75 + R() * 0.25) : R());
      objs.push({
        k: kinds[i % kinds.length],
        x: x,
        ry: 0.1 + R() * 0.8,
        s: (docH - H) * (i + R()) / n,
        z: z,
        sz: (mob ? 55 : 80) + z * (mob ? 55 : 80),
        h: 205 + R() * 65,
        a: R() * 6.28,
        b: R() * 6.28,
        c: R() * 6.28,
        v1: 0.15 + R() * 0.3,
        v2: 0.1 + R() * 0.25,
        v3: 0.08 + R() * 0.2,
        kk: (R() < 0.5 ? -1 : 1) * (0.6 + R())
      });
    }
  }

  function rs(){
    if (!cv || !c) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (W !== lastW) { lastW = W; build(); }
  }

  function draw(){
    if (!cv || !c) return;
    c.clearRect(0, 0, W, H);
    var mob = W < 700;
    objs.forEach(function(o){
      var par = 0.55 + 0.6 * o.z;
      var oy = o.ry * H - (SY - o.s) * par + (my - 0.5) * 30 * o.z;
      var ox = o.x * W + (mx - 0.5) * -40 * o.z;
      var u = o.sz * (0.7 + 0.5 * o.z);
      if (oy < -u * 1.6 || oy > H + u * 1.6) return;

      var ay, ax, az;
      if (flat[o.k]) {
        ay = Math.sin(o.a + t * o.v1) * 0.75 + spin * o.kk * 0.12;
        ax = Math.sin(o.b + t * o.v2) * 0.35;
        az = Math.sin(o.c + t * o.v3) * 0.22;
      } else {
        ay = o.a + t * o.v1 + spin * o.kk;
        ax = o.b + t * o.v2 + spin * o.kk * 0.5;
        az = o.c + t * o.v3;
      }

      var cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax), cz = Math.cos(az), sz = Math.sin(az);
      var al = (0.1 + 0.34 * o.z) * (mob ? 0.8 : 1);
      c.strokeStyle = 'hsla(' + o.h + ',80%,' + (55 + o.z * 15) + '%,' + al + ')';
      c.lineWidth = 0.9 + o.z * 0.7;
      c.beginPath();
      S[o.k].forEach(function(l){
        for (var i = 0; i < l.length; i++) {
          var p = l[i];
          var x1 = p[0] * cz - p[1] * sz, y1 = p[0] * sz + p[1] * cz;
          var x2 = x1 * cy + p[2] * sy, z2 = -x1 * sy + p[2] * cy;
          var y3 = y1 * cx - z2 * sx, z3 = y1 * sx + z2 * cx;
          var f = 1 / (1 - z3 * 0.22);
          var X = ox + x2 * u * f, Y = oy + y3 * u * f;
          i ? c.lineTo(X, Y) : c.moveTo(X, Y);
        }
      });
      c.stroke();
    });
  }

  function frame(){
    t += 0.016;
    spin += (SY - last) * 0.003;
    last = SY;
    var d = document.documentElement.scrollHeight;
    if (Math.abs(d - docH) > 40) build();
    draw();
    if (!still) requestAnimationFrame(frame);
  }

  addEventListener('resize', function(){ rs(); if (still) draw(); }, { passive: true });
  addEventListener('scroll', function(){ SY = scrollY; if (still) { spin = SY * 0.003; draw(); } }, { passive: true });
  addEventListener('pointermove', function(e){ mx = e.clientX / Math.max(W, 1); my = e.clientY / Math.max(H, 1); }, { passive: true });
  rs();
  if (still) { spin = SY * 0.003; draw(); } else frame();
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
