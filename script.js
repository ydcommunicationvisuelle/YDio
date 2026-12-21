// =========================================================
// ydio — Blueprint Light-Grid BG, Hub, Category BGs, Form
// =========================================================
(function(){
  var root = document.documentElement;
  var bar = document.getElementById('bar');
  var navbar = document.getElementById('navbar');

  addEventListener('scroll', function(){
    var y = scrollY;
    root.style.setProperty('--sy', y);
    if (bar && innerWidth <= 768) {
      var h = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    }
    if (navbar) {
      if (y > 40) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  /* Fundo Grade de Luz (blueprint + pontos pulsantes + feixe + parallax) */
  var bg = document.getElementById('bg');
  var m = document.getElementById('m');
  if (bg && m) {
    var W = 0, H = 0, C = 56, tick = 0;
    var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    var paused = false;

    function build(){
      W = innerWidth;
      H = innerHeight;
      C = W < 700 ? 40 : 56;
      bg.style.setProperty('--c', C + 'px');
      m.style.height = (H + C * 2) + 'px';
      m.innerHTML = '';

      var cols = Math.floor(W / C);
      var rows = Math.floor(H / C);
      var n = W < 700 ? 10 : 18;

      for (var i = 0; i < n; i++) {
        var d = document.createElement('i');
        d.className = 'd' + (i % 3 === 0 ? ' v' : '');
        d.style.left = (1 + Math.floor(Math.random() * Math.max(1, cols - 1))) * C + 'px';
        d.style.top = (1 + Math.floor(Math.random() * Math.max(1, rows))) * C + 'px';
        d.style.animationDuration = (4 + Math.random() * 5) + 's';
        d.style.animationDelay = '-' + (Math.random() * 8) + 's';
        m.appendChild(d);
      }
      move();
    }

    function move(){
      tick = 0;
      m.style.transform = 'translate3d(0,' + (-((scrollY * 0.25) % C)) + 'px,0)';
    }

    document.addEventListener('visibilitychange', function(){
      paused = document.hidden;
      bg.classList.toggle('is-paused', paused);
      if (!paused) move();
    });

    addEventListener('scroll', function(){
      if (!tick && !still && !paused) {
        tick = 1;
        requestAnimationFrame(move);
      }
    }, { passive: true });

    addEventListener('resize', function(){
      if (innerWidth !== W) build();
    }, { passive: true });

    build();
  }
})();

document.addEventListener("DOMContentLoaded", function(){
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  requestAnimationFrame(function(){
    requestAnimationFrame(function(){
      document.body.classList.add("is-loaded");
    });
  });

  /* Mobile Menu Toggle */
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function(){
      var isOpen = navLinks.classList.toggle("open");
      navToggle.classList.toggle("is-open", isOpen);
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    navLinks.querySelectorAll("a").forEach(function(link){
      link.addEventListener("click", function(){
        navLinks.classList.remove("open");
        navToggle.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* Backgrounds personalizados por categoria (apenas Desktop > 900px) */
  var categoryBgControllers = [];

  (function initCategoryBackgrounds(){
    if (window.innerWidth <= 900) return;
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function createLayer(slide, className){
      var layer = document.createElement("div");
      layer.className = "cat-bg " + className;
      layer.setAttribute("aria-hidden", "true");
      slide.insertBefore(layer, slide.firstChild);
      return layer;
    }

    /* 1. Identité — Glow, blur, faixas e bokeh com movimento lento */
    (function setupIdentite(){
      var slide = document.getElementById("identite");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-identite");
      var colors = ["42,82,152", "124,92,255", "31,168,201", "80,60,200", "60,120,230"];
      function rnd(s){
        return function(){
          s |= 0; s = s + 0x6D2B79F5 | 0;
          var t = Math.imul(s ^ s >>> 15, 1 | s);
          t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
          return ((t ^ t >>> 14) >>> 0) / 4294967296;
        };
      }
      var R = rnd(11);
      var html = "";
      var items = [];
      var w = Math.max(1200, slide.clientWidth || window.innerWidth);
      var h = Math.max(600, slide.clientHeight || window.innerHeight);

      for (var i = 0; i < 8; i++) {
        var bw = Math.max(360, w * 0.34) * (0.65 + R() * 0.75);
        var bh = bw * (0.65 + R() * 0.45);
        var c1 = colors[Math.floor(R() * colors.length)];
        var c2 = colors[Math.floor(R() * colors.length)];
        var a = 0.16 + R() * 0.16;
        var bx = R() * w - bw * 0.35;
        var by = R() * h - bh * 0.35;
        items.push({ bx: bx, by: by, ampX: 16 + R() * 24, ampY: 12 + R() * 20, speed: 0.00035 + R() * 0.00035, phase: R() * 6.28 });
        html += '<div class="cat-o cat-bl" style="width:' + bw + 'px;height:' + bh + 'px;transform:translate3d(' + bx + 'px,' + by + 'px,0)"><i style="background:linear-gradient(' + Math.floor(R() * 360) + 'deg,rgba(' + c1 + ',' + a + '),rgba(' + c2 + ',' + (a * 0.5) + '));filter:blur(58px);--d:' + (16 + R() * 12) + 's;animation-delay:-' + (R() * 12) + 's"></i></div>';
      }
      for (var j = 0; j < 5; j++) {
        var sw = w * 0.42 * (0.65 + R() * 0.7);
        var sh = sw * 0.09;
        var sc = colors[Math.floor(R() * colors.length)];
        var sx = R() * w - sw * 0.3;
        var sy = R() * h;
        items.push({ bx: sx, by: sy, ampX: 28 + R() * 30, ampY: 8 + R() * 12, speed: 0.00045 + R() * 0.0003, phase: R() * 6.28 });
        html += '<div class="cat-o cat-st" style="width:' + sw + 'px;height:' + sh + 'px;transform:translate3d(' + sx + 'px,' + sy + 'px,0)"><i style="background:linear-gradient(90deg,transparent,rgba(' + sc + ',.38),transparent);filter:blur(18px);transform:rotate(' + (-22 + R() * 44) + 'deg);--d:' + (14 + R() * 10) + 's;animation-delay:-' + (R() * 10) + 's"></i></div>';
      }
      for (var k = 0; k < 24; k++) {
        var kw = 5 + Math.pow(R(), 2) * 32;
        var kc = colors[Math.floor(R() * colors.length)];
        var kx = R() * w;
        var ky = R() * h;
        var style = (R() < 0.3 ? 'border:1px solid rgba(' + kc + ',.45);' : 'background:radial-gradient(circle,rgba(' + kc + ',.52),rgba(' + kc + ',.12) 60%,transparent 72%);') +
          'filter:blur(' + (0.6 + R() * 2.2) + 'px);opacity:' + (0.35 + R() * 0.45) + ';--d:' + (8 + R() * 8) + 's;animation-delay:-' + (R() * 8) + 's';
        items.push({ bx: kx, by: ky, ampX: 10 + R() * 18, ampY: 14 + R() * 20, speed: 0.0005 + R() * 0.0004, phase: R() * 6.28 });
        html += '<div class="cat-o cat-bk" style="width:' + kw + 'px;height:' + kw + 'px;transform:translate3d(' + kx + 'px,' + ky + 'px,0)"><i style="' + style + '"></i></div>';
      }
      layer.innerHTML = html + '<div class="cat-sc"></div>';
      var els = layer.querySelectorAll(".cat-o");
      var raf = 0, t0 = performance.now();
      function tick(now){
        if (!reducedMotion && !document.hidden) {
          var el = now - t0;
          for (var idx = 0; idx < items.length; idx++) {
            var it = items[idx];
            var x = it.bx + Math.sin(el * it.speed + it.phase) * it.ampX;
            var y = it.by + Math.cos(el * it.speed * 0.85 + it.phase) * it.ampY;
            els[idx].style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
          }
        }
        raf = requestAnimationFrame(tick);
      }
      if (!reducedMotion) raf = requestAnimationFrame(tick);
      categoryBgControllers.push({ slide: slide, stop: function(){ cancelAnimationFrame(raf); } });
    })();

    /* 2. Sites Web — Luz suave maior com deriva contínua e parallax */
    (function setupWebsites(){
      var slide = document.getElementById("websites");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-websites");
      var defs = [
        ["42,82,152", 0.44, 1.45, 0.14, 0.20, 0.22],
        ["124,92,255", 0.34, 1.35, 0.82, 0.45, 0.45],
        ["31,168,201", 0.24, 1.25, 0.34, 0.78, 0.14],
        ["80,60,200", 0.32, 1.55, 0.88, 0.88, 0.32],
        ["42,82,152", 0.34, 1.30, 0.10, 0.65, 0.55]
      ];
      var orbs = defs.map(function(d, i){
        var el = document.createElement("div");
        el.className = "cat-o";
        el.innerHTML = '<i style="background:radial-gradient(circle,rgba(' + d[0] + ',' + d[1] + ') 0,rgba(' + d[0] + ',' + (d[1] * 0.42) + ') 38%,rgba(' + d[0] + ',0) 72%);animation-duration:' + (18 + i * 3) + 's;animation-delay:-' + (i * 4) + 's"></i>';
        layer.appendChild(el);
        return { el: el, d: d, phase: i * 1.35 };
      });
      var raf = 0, t0 = performance.now();
      function draw(now){
        var w = slide.clientWidth || window.innerWidth;
        var h = slide.clientHeight || window.innerHeight;
        var base = Math.max(680, w * 0.62);
        var sy = window.scrollY;
        var t = (now - t0) * 0.00045;
        orbs.forEach(function(o){
          var s = base * o.d[2];
          o.el.style.width = o.el.style.height = s + "px";
          var wanderX = Math.sin(t + o.phase) * 56;
          var wanderY = Math.cos(t * 0.8 + o.phase) * 42;
          var px = o.d[3] * w - s * 0.5 + wanderX + Math.sin(sy * 0.0015 + o.d[5] * 9) * 35;
          var py = o.d[4] * h - s * 0.5 + wanderY - ((sy * o.d[5]) % 90) + 45;
          o.el.style.transform = "translate3d(" + px.toFixed(1) + "px," + py.toFixed(1) + "px,0)";
        });
        if (!reducedMotion) raf = requestAnimationFrame(draw);
      }
      raf = requestAnimationFrame(draw);
      categoryBgControllers.push({ slide: slide, stop: function(){ cancelAnimationFrame(raf); } });
    })();

    /* 3. Réseaux — Rede neural com overlay escuro para legibilidade */
    (function setupSocial(){
      var slide = document.getElementById("social");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-social");
      var cv = document.createElement("canvas");
      layer.appendChild(cv);
      var overlay = document.createElement("div");
      overlay.className = "cat-sc cat-sc-dark";
      layer.appendChild(overlay);
      var ctx = cv.getContext("2d");
      var W = 0, H = 0, P = 0, nodes = [], edges = [], out = [], pulses = [], t = 0, last = 0, raf = 0;

      function rb(a){ return Math.floor(Math.random() * a); }
      function build(){
        var Ln = 8, sv = 96;
        P = Math.max(H * 1.25, 700);
        var m = Math.round(P / sv); P = m * sv;
        nodes = []; edges = []; out = []; pulses = [];
        for (var L = 0; L < Ln; L++) {
          var x = -0.04 * W + 1.08 * W * L / (Ln - 1);
          for (var j = 0; j < m; j++) {
            var y = (j + 0.5) * sv + (L % 2) * sv / 2 + (((L * 7 + j * 13) % 9) - 4) * 2.5;
            y = ((y % P) + P) % P;
            nodes.push({ x: x + (((L * 5 + j * 11) % 7) - 3) * 3, y: y, f: 0, L: L });
          }
        }
        nodes.forEach(function(){ out.push([]); });
        for (var L2 = 0; L2 < Ln - 1; L2++) {
          for (var j2 = 0; j2 < m; j2++) {
            var a = L2 * m + j2, na = nodes[a], cand = [];
            for (var i = 0; i < m; i++) {
              var nb = nodes[(L2 + 1) * m + i], d = nb.y - na.y;
              d = ((d + P / 2) % P + P) % P - P / 2;
              cand.push({ b: (L2 + 1) * m + i, d: d });
            }
            cand.sort(function(p, q){ return Math.abs(p.d) - Math.abs(q.d); });
            for (var k = 0; k < 3; k++) {
              edges.push({ a: a, b: cand[k].b, x1: na.x, y1: na.y, x2: nodes[cand[k].b].x, y2: na.y + cand[k].d });
              out[a].push(edges.length - 1);
            }
          }
        }
        for (var pIdx = 0; pIdx < 16; pIdx++) {
          pulses.push({ e: rb(edges.length), t: Math.random(), sp: 0.35 + Math.random() * 0.3, h: pIdx % 3 ? 195 : 265 });
        }
      }
      function rs(){
        var dpr = Math.min(devicePixelRatio || 1, 1.5);
        W = Math.max(1, slide.clientWidth || window.innerWidth);
        H = Math.max(1, slide.clientHeight || window.innerHeight);
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        build();
      }
      function step(dt){
        pulses.forEach(function(p){
          p.t += p.sp * dt;
          if (p.t >= 1) {
            var e = edges[p.e]; nodes[e.b].f = 1; var o = out[e.b];
            if (o.length) { p.e = o[rb(o.length)]; p.t = 0; }
            else { var m = nodes.length / (nodes[nodes.length - 1].L + 1), n0 = rb(m); p.e = out[n0][rb(out[n0].length)]; p.t = 0; }
          }
        });
        nodes.forEach(function(n){ if (n.f > 0) n.f = Math.max(0, n.f - dt * 1.6); });
      }
      function draw(){
        ctx.clearRect(0, 0, W, H);
        var off = (window.scrollY * 0.18 + t * 6) % P, k, oy;
        ctx.strokeStyle = "rgba(90,140,255,.12)"; ctx.lineWidth = 1; ctx.beginPath();
        for (k = -1; k <= 1; k++) { oy = -off + k * P; if (oy > H || oy + P < 0) continue; edges.forEach(function(e){ ctx.moveTo(e.x1, e.y1 + oy); ctx.lineTo(e.x2, e.y2 + oy); }); }
        ctx.stroke();
        for (k = -1; k <= 1; k++) {
          oy = -off + k * P; if (oy > H || oy + P < 0) continue;
          nodes.forEach(function(n){ var y = n.y + oy; if (y < -20 || y > H + 20) return; ctx.fillStyle = "rgba(110,170,255," + (0.3 + n.f * 0.6) + ")"; ctx.beginPath(); ctx.arc(n.x, y, 1.8 + n.f * 2.6, 0, 6.2832); ctx.fill(); });
        }
        pulses.forEach(function(p){
          var e = edges[p.e], t0 = Math.max(0, p.t - 0.22);
          for (k = -1; k <= 1; k++) {
            oy = -off + k * P;
            var xh = e.x1 + (e.x2 - e.x1) * p.t, yh = e.y1 + (e.y2 - e.y1) * p.t + oy;
            if (yh < -30 || yh > H + 30) continue;
            var xt = e.x1 + (e.x2 - e.x1) * t0, yt = e.y1 + (e.y2 - e.y1) * t0 + oy;
            var g = ctx.createLinearGradient(xt, yt, xh, yh);
            g.addColorStop(0, "hsla(" + p.h + ",90%,65%,0)");
            g.addColorStop(1, "hsla(" + p.h + ",90%,70%,.85)");
            ctx.strokeStyle = g; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(xt, yt); ctx.lineTo(xh, yh); ctx.stroke();
            ctx.fillStyle = "hsla(" + p.h + ",90%,65%,.16)"; ctx.beginPath(); ctx.arc(xh, yh, 8, 0, 6.2832); ctx.fill();
            ctx.fillStyle = "hsla(" + p.h + ",95%,78%,.95)"; ctx.beginPath(); ctx.arc(xh, yh, 2.3, 0, 6.2832); ctx.fill();
          }
        });
      }
      function frame(now){
        if (document.hidden) { raf = requestAnimationFrame(frame); return; }
        var dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; t += dt;
        if (!reducedMotion) step(dt);
        draw();
        raf = requestAnimationFrame(frame);
      }
      rs();
      window.addEventListener("resize", rs, { passive: true });
      if (reducedMotion) { for (var i = 0; i < 6; i++) nodes[rb(nodes.length)].f = 0.8; draw(); }
      else raf = requestAnimationFrame(frame);
      categoryBgControllers.push({ slide: slide, stop: function(){ cancelAnimationFrame(raf); } });
    })();

    /* 4. IA — Ondas de sinal em círculos concêntricos */
    (function setupIA(){
      var slide = document.getElementById("ia");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-ia");
      var hues = [205, 265, 185, 235, 275, 195];
      var items = [];
      var w = Math.max(1200, slide.clientWidth || window.innerWidth);
      var h = Math.max(600, slide.clientHeight || window.innerHeight);
      for (var i = 0; i < 5; i++) {
        var D = Math.min(w, h) * 1.1 * (0.85 + (i * 37 % 10) / 30);
        var el = document.createElement("div");
        el.className = "cat-s";
        el.style.cssText = "width:" + D + "px;height:" + D + "px;--h:" + hues[i % hues.length];
        el.innerHTML = '<i class="cat-r"></i><i class="cat-r"></i><i class="cat-r"></i><i class="cat-r"></i><i class="cat-p"></i>';
        var dur = (14 + i % 3 * 2) + "s";
        el.querySelectorAll(".cat-r").forEach(function(r, idx){
          r.style.animationDuration = dur;
          r.style.animationDelay = -(idx * 4) + "s";
        });
        layer.appendChild(el);
        items.push({ el: el, D: D, x: i % 2 ? 0.8 : 0.2, y: 0.25 + ((i * 53) % 50) / 100, par: 0.2 + ((i * 29) % 30) / 100 });
      }
      function move(){
        var sy = window.scrollY;
        items.forEach(function(o){
          var px = o.x * w - o.D / 2 + Math.sin(sy * 0.0012 + o.D) * 36;
          var py = o.y * h - o.D / 2 - ((sy * o.par) % 70) + 35;
          o.el.style.transform = "translate3d(" + px.toFixed(1) + "px," + py.toFixed(1) + "px,0)";
        });
      }
      move();
      window.addEventListener("scroll", move, { passive: true });
      categoryBgControllers.push({ slide: slide, stop: function(){ window.removeEventListener("scroll", move); } });
    })();

    /* 5. VR — Globo 3D em pontos (SEM o anel orbital) */
    (function setupVR(){
      var slide = document.getElementById("vr");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-vr");
      var cv = document.createElement("canvas");
      layer.appendChild(cv);
      var ctx = cv.getContext("2d");
      var W = 0, H = 0, dpr = 1, cx = 0, cy = 0, R = 0, pts = [];
      var rot = 0, tx = 0, ty = 0, mx = 0.5, my = 0.5, sy = 0, raf = 0;

      function build(){
        var N = 900; pts = [];
        for (var i = 0; i < N; i++) {
          var y = 1 - 2 * (i + 0.5) / N;
          var r = Math.sqrt(Math.max(0, 1 - y * y));
          var th = i * 2.399963;
          pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
        }
      }
      function rs(){
        dpr = Math.min(devicePixelRatio || 1, 2);
        W = Math.max(1, slide.clientWidth || window.innerWidth);
        H = Math.max(1, slide.clientHeight || window.innerHeight);
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        R = Math.min(W, H) * 0.34;
        cx = W * 0.72; cy = H * 0.5;
        build();
      }
      function onMove(e){
        var rect = slide.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          mx = (e.clientX - rect.left) / rect.width;
          my = (e.clientY - rect.top) / rect.height;
        }
      }
      function onScroll(){ sy = window.scrollY; }
      function frame(){
        if (!document.hidden) {
          rot += 0.0028;
          tx += ((my - 0.5) * 0.7 - tx) * 0.05;
          ty += ((mx - 0.5) * 0.9 - ty) * 0.05;
          ctx.clearRect(0, 0, W, H);
          var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.65);
          g.addColorStop(0, "rgba(42,82,152,.26)");
          g.addColorStop(0.6, "rgba(60,50,150,.08)");
          g.addColorStop(1, "rgba(4,6,14,0)");
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          var ya = rot + ty + sy * 0.0015, xa = 0.35 + tx;
          var cYa = Math.cos(ya), sYa = Math.sin(ya), cXa = Math.cos(xa), sXa = Math.sin(xa);
          for (var i = 0; i < pts.length; i++) {
            var p = pts[i];
            var x1 = p[0] * cYa + p[2] * sYa, z1 = -p[0] * sYa + p[2] * cYa;
            var y2 = p[1] * cXa - z1 * sXa, z2 = p[1] * sXa + z1 * cXa;
            var f = 3 / (3 - z2), d = Math.max(0, Math.min(1, (z2 + 1.5) / 3));
            var al = 0.08 + 0.62 * d * d;
            ctx.fillStyle = "hsla(" + (205 + d * 70) + ",85%," + (40 + d * 32) + "%," + al + ")";
            ctx.beginPath();
            ctx.arc(cx + x1 * R * f, cy + y2 * R * f, (0.55 + 1.75 * d) * f, 0, 6.2832);
            ctx.fill();
          }
        }
        if (!reducedMotion) raf = requestAnimationFrame(frame);
      }
      rs(); frame();
      window.addEventListener("resize", rs, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      slide.addEventListener("pointermove", onMove, { passive: true });
      categoryBgControllers.push({
        slide: slide,
        stop: function(){
          cancelAnimationFrame(raf);
          window.removeEventListener("resize", rs);
          window.removeEventListener("scroll", onScroll);
          slide.removeEventListener("pointermove", onMove);
        }
      });
    })();
  })();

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
    if (window.innerWidth > 768 && navLinks) {
      navLinks.classList.remove("open");
      if (navToggle) navToggle.classList.remove("is-open");
      document.body.style.overflow = "";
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
          headers: { "Accept": "application/json" },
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

    var W = 0, H = 0, pts = [], rafId = 0;
    var pointer = { x: -999, y: -999 };
    var still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    var cardVisible = false;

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
      if (still) drawFrame();
    }

    function drawFrame(){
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
    }

    function loop(){
      rafId = 0;
      if (still || document.hidden || !cardVisible) return;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    function startLoop(){
      if (!rafId && !still && !document.hidden && cardVisible) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(card);
    } else {
      addEventListener("resize", resize, { passive: true });
    }

    if (typeof IntersectionObserver !== "undefined") {
      var cardObs = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          cardVisible = entry.isIntersecting;
          if (cardVisible) startLoop();
        });
      }, { threshold: 0.01 });
      cardObs.observe(card);
    } else {
      cardVisible = true;
      startLoop();
    }

    document.addEventListener("visibilitychange", function(){
      if (!document.hidden) startLoop();
    });

    card.addEventListener("pointermove", function(e){
      var rect = card.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }, { passive: true });

    card.addEventListener("pointerleave", function(){
      pointer.x = -999;
      pointer.y = -999;
    });
  })();
});
