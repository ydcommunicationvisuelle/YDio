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
      if (y > 40 || innerWidth > 900) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  /* Fundo Grade de Luz */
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

  /* Hero Scroll Arrow -> direto para Identité (#hub-viewport) */
  var scrollArrow = document.getElementById("hero-scroll-arrow");
  if (scrollArrow) {
    scrollArrow.addEventListener("click", function(e){
      var target = document.getElementById("hub-viewport");
      if (target) {
        e.preventDefault();
        var offset = window.innerWidth > 900 ? 76 : 84;
        var y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    });
  }

  /* Mobile Menu Toggle + Backdrop Blur (com proteção contra duplo bind e ESC) */
  var navToggle = document.getElementById("nav-toggle");
  var navLinks = document.getElementById("nav-links");
  var navBackdrop = document.getElementById("nav-backdrop");

  function setMobileMenuState(isOpen){
    if (!navLinks || !navToggle) return;
    navLinks.classList.toggle("open", isOpen);
    navToggle.classList.toggle("is-open", isOpen);
    if (navBackdrop) navBackdrop.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.classList.toggle("menu-open", isOpen);
    document.body.style.overflow = isOpen ? "hidden" : "";
    document.documentElement.style.overflow = isOpen ? "hidden" : "";
  }

  function closeMobileMenu(){
    setMobileMenuState(false);
  }

  if (navToggle && navLinks && !navToggle.dataset.ydBound) {
    navToggle.dataset.ydBound = "1";
    navToggle.addEventListener("click", function(e){
      e.preventDefault();
      e.stopPropagation();
      var nextState = !navLinks.classList.contains("open");
      setMobileMenuState(nextState);
    });
  }

  if (navBackdrop && !navBackdrop.dataset.ydBound) {
    navBackdrop.dataset.ydBound = "1";
    navBackdrop.addEventListener("click", function(e){
      e.preventDefault();
      closeMobileMenu();
    });
  }

  document.addEventListener("keydown", function(e){
    if (e.key === "Escape" && navLinks && navLinks.classList.contains("open")) {
      closeMobileMenu();
    }
  });

  /* Fecha o menu ao clicar em qualquer âncora dele (inclui "Contact") */
  if (navLinks) {
    navLinks.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener("click", closeMobileMenu);
    });
  }

  /* Backgrounds personalizados por categoria (PC e Mobile) */
  (function initCategoryBackgrounds(){
    var reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var isMobile = window.innerWidth <= 900;

    function createLayer(slide, className){
      var layer = document.createElement("div");
      layer.className = "cat-bg " + className;
      layer.setAttribute("aria-hidden", "true");
      slide.insertBefore(layer, slide.firstChild);
      return layer;
    }

    function createCanvasMorphBg(slideId, opts){
      var slide = document.getElementById(slideId);
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-morph yd-bg-layer");
      var cv = document.createElement("canvas");
      layer.appendChild(cv);
      var veil = document.createElement("div");
      veil.className = "yd-bg-veil";
      layer.appendChild(veil);
      var ctx = cv.getContext("2d");

      var HOLD = 6, MORPH = 3, INTENSITY = 1;
      var W = 0, H = 0, dots = [], codes = [], last = null, time = 0, raf = 0;
      function rand(a,b){ return a + Math.random()*(b-a); }
      function lerp(a,b,t){ return a + (b-a)*t; }
      function ease(t){ return t<.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }

      function resize(){
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = Math.max(1, layer.clientWidth || slide.clientWidth || window.innerWidth);
        H = Math.max(1, layer.clientHeight || slide.clientHeight || window.innerHeight);
        cv.width = W*dpr; cv.height = H*dpr;
        ctx.setTransform(dpr,0,0,dpr,0,0);
        var n = Math.min(60, Math.round(W*H/22000));
        dots = Array.from({length:n}, function(){ return {x:rand(0,W), y:rand(0,H), vx:rand(-6,6), vy:rand(-6,6)}; });
        codes = Array.from({length: W<700 ? 6 : 12}, function(_,i){
          return {t:opts.symbols[i % opts.symbols.length], x:rand(0,W), y:rand(0,H), v:rand(3,8), s:rand(12,17), p:rand(0,6)};
        });
        draw(0);
      }

      function rect(x,y,w,h,r){
        r = Math.max(0, Math.min(r, w/2, h/2));
        ctx.beginPath();
        ctx.moveTo(x+r,y);
        ctx.arcTo(x+w,y,x+w,y+h,r);
        ctx.arcTo(x+w,y+h,x,y+h,r);
        ctx.arcTo(x,y+h,x,y,r);
        ctx.arcTo(x,y,x+w,y,r);
        ctx.closePath();
      }

      function drawNetwork(dt){
        for (var i = 0; i < dots.length; i++) {
          var d = dots[i];
          d.x = (d.x + d.vx*dt + W) % W;
          d.y = (d.y + d.vy*dt + H) % H;
          ctx.fillStyle = 'rgba(167,139,250,.32)';
          ctx.fillRect(d.x, d.y, 1.6, 1.6);
        }
        ctx.lineWidth = 1;
        for (var i2 = 0; i2 < dots.length; i2++) {
          for (var j = i2 + 1; j < dots.length; j++) {
            var a = dots[i2], b = dots[j], dist = Math.hypot(a.x-b.x, a.y-b.y);
            if (dist < 130) {
              ctx.strokeStyle = 'rgba(99,102,241,' + (.14*(1-dist/130)) + ')';
              ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
            }
          }
        }
      }

      function drawCodes(dt){
        ctx.textAlign = 'center';
        for (var i = 0; i < codes.length; i++) {
          var c = codes[i];
          c.y -= c.v*dt;
          if (c.y < -30){ c.y = H+30; c.x = rand(0,W); }
          ctx.font = c.s + 'px ui-monospace, Menlo, Consolas, monospace';
          ctx.fillStyle = 'rgba(165,180,252,' + (.13 + .07*Math.sin(time*.5 + c.p)) + ')';
          ctx.fillText(c.t, c.x, c.y);
        }
      }

      function drawGuides(x,y,w,h,alpha){
        if (alpha <= .01) return;
        var cx = x+w/2, cy = y+h*.36;
        ctx.save();
        ctx.globalAlpha *= alpha;
        ctx.lineWidth = 1;
        ctx.strokeStyle = 'rgba(165,180,252,.22)';
        ctx.setLineDash([4,6]);
        ctx.lineDashOffset = -time*4;
        [.17,.24,.31].forEach(function(r){ ctx.beginPath(); ctx.arc(cx,cy,w*r,0,Math.PI*2); ctx.stroke(); });
        ctx.beginPath();
        ctx.moveTo(x,cy); ctx.lineTo(x+w,cy);
        ctx.moveTo(cx,y); ctx.lineTo(cx,y+h*.58);
        ctx.stroke();
        ctx.setLineDash([]);
        var ang = -Math.PI/4 + Math.sin(time*.4)*.35;
        var px = cx + Math.cos(-Math.PI/4)*w*.17, py = cy + Math.sin(-Math.PI/4)*w*.17;
        var dx = Math.cos(ang+Math.PI/2)*w*.17, dy = Math.sin(ang+Math.PI/2)*w*.17;
        ctx.strokeStyle = 'rgba(196,181,253,.6)';
        ctx.beginPath(); ctx.moveTo(px-dx,py-dy); ctx.lineTo(px+dx,py+dy); ctx.stroke();
        ctx.fillStyle = 'rgba(196,181,253,.8)';
        [-1,1].forEach(function(k){ ctx.beginPath(); ctx.arc(px+dx*k,py+dy*k,3.5,0,Math.PI*2); ctx.fill(); });
        ctx.fillRect(px-3.5,py-3.5,7,7);
        ctx.restore();
      }

      function drawMark(x,y,w,h){
        var r = Math.min(w,h)/2, cx = x+w/2, cy = y+h/2;
        var g = ctx.createLinearGradient(x,y,x+w,y+h);
        g.addColorStop(0,'rgba(139,92,246,.75)');
        g.addColorStop(1,'rgba(37,99,235,.65)');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
        ctx.fillStyle = 'rgba(10,8,32,.75)';
        ctx.beginPath();
        ctx.moveTo(cx-r*.5, cy+r*.5);
        ctx.quadraticCurveTo(cx-r*.5, cy-r*.5, cx+r*.5, cy-r*.5);
        ctx.quadraticCurveTo(cx+r*.5, cy+r*.5, cx-r*.5, cy+r*.5);
        ctx.fill();
      }

      function cropMarks(x,y,w,h){
        ctx.strokeStyle = 'rgba(165,180,252,.35)'; ctx.lineWidth = 1;
        ctx.beginPath();
        [[-1],[1]].forEach(function(sxArr){
          var sx = sxArr[0], px = sx < 0 ? x : x+w;
          [[-1],[1]].forEach(function(syArr){
            var sy = syArr[0], py = sy < 0 ? y : y+h;
            ctx.moveTo(px+sx*8,py); ctx.lineTo(px+sx*24,py);
            ctx.moveTo(px,py+sy*8); ctx.lineTo(px,py+sy*24);
          });
        });
        ctx.stroke();
      }

      function drawMorph(){
        var list = opts.items;
        var step = HOLD + MORPH;
        var i = Math.floor(time/step) % list.length;
        var local = time % step;
        var t = local > HOLD ? ease((local-HOLD)/MORPH) : 0;
        var A = list[i], B = list[(i+1) % list.length];

        var wide = W > 900;
        var maxW = wide ? W * 0.24 : W * 0.36;
        var maxH = wide ? H * 0.27 : H * 0.22;
        function dim(D){
          var h = Math.min(maxH, maxW/D.ratio) * D.size;
          return [h*D.ratio, h];
        }
        var dimA = dim(A), dimB = dim(B);
        var w = lerp(dimA[0], dimB[0], t), h = lerp(dimA[1], dimB[1], t);

        var cx = wide ? Math.max(w * 0.5 + 36, W * 0.17) : Math.max(w * 0.5 + 18, W * 0.23);
        var cy = wide ? Math.max(h * 0.5 + 88, H * 0.20) : Math.max(h * 0.5 + 76, H * 0.15);
        var x = cx - w/2, y = cy - h/2;

        ctx.save();
        ctx.globalAlpha = (wide ? 0.85 : 0.42) * INTENSITY;

        var grad = ctx.createLinearGradient(x,y,x+w,y+h);
        grad.addColorStop(0,'rgba(167,139,250,.55)');
        grad.addColorStop(1,'rgba(59,130,246,.45)');
        ctx.shadowColor = 'rgba(124,58,237,.5)';
        ctx.shadowBlur = 22;
        ctx.fillStyle = opts.isIdentity ? 'rgba(10,8,32,.56)' : 'rgba(10,8,32,.52)';
        rect(x,y,w,h, opts.isIdentity ? 8 : 16); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = grad; ctx.lineWidth = 1.4;
        ctx.stroke();

        if (opts.isIdentity) {
          cropMarks(x,y,w,h);
          drawGuides(x,y,w,h, lerp(A.guides,B.guides,t));
          A.b.forEach(function(a,k){
            var b = B.b[k];
            var tk = Math.max(0, Math.min(1, t*1.3 - k*.03));
            var vals = a.map(function(v,n){ return lerp(v,b[n],tk); });
            var bx = x+vals[0]*w/100, by = y+vals[1]*h/100, bW = vals[2]*w/100, bH = vals[3]*h/100;
            if (bW < 1 || bH < 1) return;
            if (k === 0){ drawMark(bx,by,bW,bH); return; }
            rect(bx,by,bW,bH, vals[4]/100*Math.min(bW,bH) + 2*(vals[4]<10));
            ctx.fillStyle = opts.fills[k]; ctx.fill();
          });
        } else {
          A.b.forEach(function(a,k){
            var b = B.b[k];
            var tk = Math.max(0, Math.min(1, t*1.3 - k*.033));
            var px = lerp(a[0],b[0],tk)/100, py = lerp(a[1],b[1],tk)/100;
            var pw = lerp(a[2],b[2],tk)/100, ph = lerp(a[3],b[3],tk)/100;
            rect(x+px*w, y+py*h, pw*w, ph*h, 6);
            if (k === 5){ ctx.fillStyle = 'rgba(124,58,237,.45)'; ctx.fill(); return; }
            ctx.fillStyle = k===2 ? 'rgba(67,56,202,.22)' : 'rgba(99,102,241,.14)';
            ctx.fill();
            ctx.strokeStyle = 'rgba(147,160,255,.22)'; ctx.lineWidth = 1; ctx.stroke();
          });
        }

        var label = t < .5 ? A.name : B.name;
        ctx.globalAlpha *= Math.abs(t-.5)*2;
        ctx.fillStyle = 'rgba(196,181,253,.72)';
        ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, y+h+20);
        ctx.restore();
      }

      function draw(dt){
        ctx.clearRect(0,0,W,H);
        drawNetwork(dt);
        drawCodes(dt);
        drawMorph();
      }

      function loop(now){
        var dt = last === null ? 0 : Math.min((now-last)/1000, .05);
        last = now; time += dt;
        draw(dt);
        raf = requestAnimationFrame(loop);
      }

      function start(){
        cancelAnimationFrame(raf); last = null;
        if (reducedMotion || document.hidden){ draw(0); return; }
        raf = requestAnimationFrame(loop);
      }

      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', start);
      resize();
      start();
    }

    /* 1. Identité */
    createCanvasMorphBg("identite", {
      isIdentity: true,
      symbols: ['Aa','CMYK','#6D28D9','Pantone','®','&','300 dpi','RGB','Ag','©'],
      fills: ['','rgba(196,181,253,.3)','rgba(147,160,255,.2)','rgba(67,56,202,.24)','rgba(147,160,255,.16)',
        'rgba(147,160,255,.16)','rgba(124,58,237,.45)','rgba(139,92,246,.65)','rgba(59,130,246,.6)','rgba(30,58,138,.85)'],
      items: [
        { name:'logotipo · construction', ratio:1, size:.92, guides:1,
          b:[[33,19,34,34,50],[24,62,52,7,2],[32,73,36,2.5,1],[50,36,0,0,0],[50,80,0,0,0],[50,80,0,0,0],[50,84,0,0,0],[35,84,8,8,50],[46,84,8,8,50],[57,84,8,8,50]] },
        { name:'carte de visite · 85 × 55 mm', ratio:1.55, size:.82, guides:0,
          b:[[8,13,17,26.35,50],[8,52,42,9,2],[8,66,30,4,1],[68,0,32,100,0],[8,77,34,3.5,1],[8,85,27,3.5,1],[76,77,16,7,4],[76,13,4,6.2,50],[82,13,4,6.2,50],[88,13,4,6.2,50]] },
        { name:'flyer · A5', ratio:.707, size:1, guides:0,
          b:[[8,6,14,9.9,50],[26,8,44,3.4,2],[26,13,28,1.8,1],[0,21,100,40,0],[8,66,70,5,2],[8,74,84,2,1],[8,85,40,6.5,8],[68,87,6,4.24,50],[77,87,6,4.24,50],[86,87,6,4.24,50]] }
      ]
    });

    /* 2. Sites Web */
    createCanvasMorphBg("websites", {
      isIdentity: false,
      symbols: ['</>','{ }','<div>','#','( )','@media','CSS','JS','<h1>','flex'],
      items: [
        { name:'desktop · 1440px', ratio:1.6, size:1,
          b:[[5,5,14,4],[68,5,27,4],[52,17,43,40],[5,21,40,8],[5,34,34,5],[5,46,17,8],[5,65,28,28],[36,65,28,28],[67,65,28,28]] },
        { name:'tablet · 768px', ratio:.75, size:.95,
          b:[[6,4,22,3],[70,4,24,3],[6,11,88,30],[6,45,70,5],[6,53,55,3],[6,59,30,5],[6,69,42,13],[52,69,42,13],[6,84,88,12]] },
        { name:'mobile · 390px', ratio:.49, size:.88,
          b:[[8,4,32,3],[80,4,12,3],[8,11,84,22],[8,36,80,4],[8,42,64,2.5],[8,47,46,5],[8,56,84,12],[8,70,84,12],[8,84,84,12]] }
      ]
    });

    /* 3. Réseaux */
    (function setupSocial(){
      var slide = document.getElementById("social");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-social yd-bg-layer");
      var cv = document.createElement("canvas");
      layer.appendChild(cv);
      var veil = document.createElement("div");
      veil.className = "yd-bg-veil";
      layer.appendChild(veil);
      var ctx = cv.getContext("2d");

      var HOLD = 6, MORPH = 3, INTENSITY = 1;
      var FORMATS = [
        { name:'Instagram · post',
          b:[[6,7,12,5.9,50],[22,8,34,2,50],[22,11,22,1.4,50],[0,16,100,49,0],[6,68,8,3.9,50],[18,68,8,3.9,50],[30,68,8,3.9,50],[6,75,80,2,50],[6,79,56,2,50],[6,90,88,5,50]] },
        { name:'Facebook · publication',
          b:[[6,13,12,5.9,50],[22,14,42,2,50],[22,17,24,1.4,50],[6,36,88,39,8],[6,79,27,5,30],[36.5,79,27,5,30],[67,79,27,5,30],[6,24,86,2,50],[6,29,64,2,50],[6,6,88,4,50]] },
        { name:'TikTok · vidéo vertical',
          b:[[82,44,13,6.4,50],[6,79,36,2,50],[6,83,0,0,50],[0,0,100,100,0],[83,55,11,5.4,50],[83,64,11,5.4,50],[83,73,11,5.4,50],[6,84,64,2,50],[6,88,46,2,50],[6,94,88,1,50]] },
        { name:'Snapchat · story',
          b:[[6,7,11,5.4,50],[21,8,30,2,50],[21,11,18,1.4,50],[3,3,94,82,10],[12,89,11,5.4,50],[41,87.5,18,8.9,50],[77,89,11,5.4,50],[3,52,94,7,0],[30,54.5,40,2,50],[6,4.5,88,.8,50]] }
      ];
      var FILLS = [
        'rgba(139,92,246,.7)','rgba(196,181,253,.3)','rgba(147,160,255,.18)','rgba(67,56,202,.22)',
        'rgba(167,139,250,.45)','rgba(129,140,248,.4)','rgba(96,165,250,.38)',
        'rgba(196,181,253,.22)','rgba(147,160,255,.18)','rgba(124,58,237,.28)'
      ];
      var ICONS = ['heart','thumb','chat','play','heart','thumb','plus','hash'];

      var W = 0, H = 0, dots = [], codes = [], floaters = [], last = null, time = 0, raf = 0;
      function rand(a,b){ return a + Math.random()*(b-a); }
      function lerp(a,b,t){ return a + (b-a)*t; }
      function ease(t){ return t<.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }

      function resize(){
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = Math.max(1, layer.clientWidth || slide.clientWidth || window.innerWidth);
        H = Math.max(1, layer.clientHeight || slide.clientHeight || window.innerHeight);
        cv.width = W*dpr; cv.height = H*dpr;
        ctx.setTransform(dpr,0,0,dpr,0,0);
        var n = Math.min(55, Math.round(W*H/23000));
        dots = Array.from({length:n}, function(){ return {x:rand(0,W), y:rand(0,H), vx:rand(-4.5,4.5), vy:rand(-4.5,4.5)}; });
        codes = Array.from({length: W<700 ? 6 : 14}, function(_,i){
          return {t:ICONS[i % ICONS.length], x:rand(0,W), y:rand(0,H), v:rand(2.2,5.5), s:rand(14,22), p:rand(0,6)};
        });
        floaters = Array.from({length: W<700 ? 8 : 14}, function(_,i){
          return {
            kind: i % 3 === 1 ? 'thumb' : 'heart',
            xBase: rand(0.05, 0.92),
            phase: rand(0, 1),
            speed: rand(0.045, 0.085),
            size: rand(12, 20),
            sway: rand(8, 18),
            hue: i % 2 === 0 ? '196,181,253' : '129,140,248'
          };
        });
        draw(0);
      }

      function rect(x,y,w,h,r){
        r = Math.max(0, Math.min(r, w/2, h/2));
        ctx.beginPath();
        ctx.moveTo(x+r,y);
        ctx.arcTo(x+w,y,x+w,y+h,r);
        ctx.arcTo(x+w,y+h,x,y+h,r);
        ctx.arcTo(x,y+h,x,y,r);
        ctx.arcTo(x,y,x+w,y,r);
        ctx.closePath();
      }

      function drawNetwork(dt){
        for (var i = 0; i < dots.length; i++) {
          var d = dots[i];
          d.x = (d.x + d.vx*dt + W) % W;
          d.y = (d.y + d.vy*dt + H) % H;
          ctx.fillStyle = 'rgba(167,139,250,.32)';
          ctx.fillRect(d.x, d.y, 1.6, 1.6);
        }
        ctx.lineWidth = 1;
        for (var i2 = 0; i2 < dots.length; i2++) {
          for (var j = i2 + 1; j < dots.length; j++) {
            var a = dots[i2], b = dots[j], dist = Math.hypot(a.x-b.x, a.y-b.y);
            if (dist < 130) {
              ctx.strokeStyle = 'rgba(99,102,241,' + (.15*(1-dist/130)) + ')';
              ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
            }
          }
        }
      }

      function icon(type,x,y,s){
        var r = s/2;
        ctx.beginPath();
        if (type === 'heart') {
          ctx.moveTo(x, y+r*.85);
          ctx.bezierCurveTo(x-r*1.5, y-r*.2, x-r*.7, y-r*1.25, x, y-r*.4);
          ctx.bezierCurveTo(x+r*.7, y-r*1.25, x+r*1.5, y-r*.2, x, y+r*.85);
        } else if (type === 'thumb') {
          ctx.moveTo(x - r*0.65, y + r*0.15);
          ctx.lineTo(x - r*0.25, y + r*0.15);
          ctx.lineTo(x + r*0.15, y - r*0.85);
          ctx.quadraticCurveTo(x + r*0.55, y - r*0.95, x + r*0.5, y - r*0.35);
          ctx.lineTo(x + r*0.92, y - r*0.35);
          ctx.quadraticCurveTo(x + r*1.05, y + r*0.1, x + r*0.85, y + r*0.45);
          ctx.quadraticCurveTo(x + r*0.92, y + r*0.82, x + r*0.42, y + r*0.85);
          ctx.lineTo(x - r*0.25, y + r*0.85);
          ctx.closePath();
          ctx.moveTo(x - r*0.95, y + r*0.05);
          ctx.rect(x - r*0.95, y + r*0.05, r*0.42, r*0.85);
        } else if (type === 'chat') {
          ctx.arc(x, y, r*.85, Math.PI*.82, Math.PI*.68 + Math.PI*2);
          ctx.lineTo(x-r*.9, y+r*.9);
          ctx.closePath();
        } else if (type === 'play') {
          ctx.moveTo(x-r*.5,y-r*.75); ctx.lineTo(x+r*.8,y); ctx.lineTo(x-r*.5,y+r*.75); ctx.closePath();
        } else if (type === 'plus') {
          ctx.moveTo(x-r*.7,y); ctx.lineTo(x+r*.7,y); ctx.moveTo(x,y-r*.7); ctx.lineTo(x,y+r*.7);
        } else {
          [-.3,.3].forEach(function(k){
            ctx.moveTo(x+r*(k+.12),y-r*.8); ctx.lineTo(x+r*(k-.12),y+r*.8);
            ctx.moveTo(x-r*.75,y+r*k); ctx.lineTo(x+r*.75,y+r*k);
          });
        }
        ctx.stroke();
      }

      function drawCodes(dt){
        ctx.lineWidth = 1.3; ctx.lineJoin = 'round';
        for (var i = 0; i < codes.length; i++) {
          var c = codes[i];
          c.y -= c.v*dt;
          if (c.y < -30){ c.y = H+30; c.x = rand(0,W); }
          ctx.strokeStyle = 'rgba(165,180,252,' + (.15 + .07*Math.sin(time*.4 + c.p)) + ')';
          icon(c.t, c.x + Math.sin(time*.35 + c.p)*7, c.y, c.s);
        }
      }

      function drawFloaters(){
        ctx.save();
        ctx.lineWidth = 1.4;
        ctx.lineJoin = 'round';
        for (var i = 0; i < floaters.length; i++) {
          var f = floaters[i];
          var prog = (time * f.speed + f.phase) % 1;
          var y = H * (1.06 - prog * 1.14);
          var x = W * f.xBase + Math.sin(prog * Math.PI * 2 + i) * f.sway;
          var alpha = Math.sin(prog * Math.PI) * 0.42;
          if (alpha <= 0.01) continue;
          ctx.strokeStyle = 'rgba(' + f.hue + ',' + alpha.toFixed(3) + ')';
          icon(f.kind, x, y, f.size);
        }
        ctx.restore();
      }

      function drawPhone(){
        var step = HOLD + MORPH;
        var i = Math.floor(time/step) % FORMATS.length;
        var local = time % step;
        var t = local > HOLD ? ease((local-HOLD)/MORPH) : 0;
        var A = FORMATS[i], B = FORMATS[(i+1) % FORMATS.length];

        var wide = W > 900;
        var maxW = wide ? W * 0.22 : W * 0.36;
        var maxH = wide ? H * 0.30 : H * 0.24;
        var h = Math.min(maxH, maxW / 0.49);
        var w = h * 0.49;

        var cx = wide ? Math.max(w * 0.5 + 36, W * 0.17) : Math.max(w * 0.5 + 18, W * 0.23);
        var cy = wide ? Math.max(h * 0.5 + 84, H * 0.20) : Math.max(h * 0.5 + 72, H * 0.15);
        var x = cx - w/2, y = cy - h/2 + Math.sin(time*.3)*4;

        ctx.save();
        ctx.globalAlpha = (wide ? 0.88 : 0.44) * INTENSITY;

        var grad = ctx.createLinearGradient(x,y,x+w,y+h);
        grad.addColorStop(0,'rgba(167,139,250,.55)');
        grad.addColorStop(1,'rgba(59,130,246,.45)');
        ctx.shadowColor = 'rgba(124,58,237,.55)';
        ctx.shadowBlur = 22;
        ctx.fillStyle = 'rgba(10,8,32,.54)';
        rect(x,y,w,h,w*.13); ctx.fill();
        ctx.shadowBlur = 0;
        ctx.strokeStyle = grad; ctx.lineWidth = 1.4;
        ctx.stroke();

        ctx.save();
        rect(x+4,y+4,w-8,h-8,w*.11); ctx.clip();
        A.b.forEach(function(a,k){
          var b = B.b[k];
          var tk = Math.max(0, Math.min(1, t*1.3 - k*.03));
          var vals = a.map(function(v,n){ return lerp(v,b[n],tk); });
          var bW = vals[2]*w/100, bH = vals[3]*h/100;
          if (bW < 1 || bH < 1) return;
          rect(x+vals[0]*w/100, y+vals[1]*h/100, bW, bH, vals[4]/100*Math.min(bW,bH));
          ctx.fillStyle = FILLS[k]; ctx.fill();
        });

        for (var rIdx = 0; rIdx < 3; rIdx++) {
          var k = ((time * 0.18) + rIdx * 0.33) % 1;
          var rx = x + w * (0.56 + rIdx * 0.14) + Math.sin(k * Math.PI * 2 + rIdx) * 5;
          var ry = y + h * (0.76 - k * 0.42);
          ctx.strokeStyle = 'rgba(196,181,253,' + (0.62 * Math.sin(k * Math.PI)).toFixed(3) + ')';
          ctx.lineWidth = 1.3;
          icon(rIdx === 1 ? 'thumb' : 'heart', rx, ry, w * 0.11);
        }
        ctx.restore();

        var label = t < .5 ? A.name : B.name;
        ctx.globalAlpha *= Math.abs(t-.5)*2;
        ctx.fillStyle = 'rgba(196,181,253,.76)';
        ctx.font = '11px ui-monospace, Menlo, Consolas, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, cx, y+h+20);
        ctx.restore();
      }

      function draw(dt){
        ctx.clearRect(0,0,W,H);
        drawNetwork(dt);
        drawCodes(dt);
        drawFloaters();
        drawPhone();
      }

      function loop(now){
        var dt = last === null ? 0 : Math.min((now-last)/1000, .05);
        last = now; time += dt;
        draw(dt);
        raf = requestAnimationFrame(loop);
      }

      function start(){
        cancelAnimationFrame(raf); last = null;
        if (reducedMotion || document.hidden){ draw(0); return; }
        raf = requestAnimationFrame(loop);
      }

      window.addEventListener('resize', resize, { passive: true });
      document.addEventListener('visibilitychange', start);
      resize();
      start();
    })();

    /* 4. IA */
    (function setupIA(){
      var slide = document.getElementById("ia");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-ia");
      var hues = [205, 265, 185, 235, 275, 195];
      var spots = [
        [0.14, 0.22, 0.82], [0.84, 0.19, 0.72], [0.48, 0.76, 0.92],
        [0.24, 0.82, 0.68], [0.88, 0.72, 0.84], [0.62, 0.26, 0.64]
      ];
      var items = [];
      var w = Math.max(360, layer.clientWidth || slide.clientWidth || window.innerWidth);
      var h = Math.max(480, layer.clientHeight || slide.clientHeight || window.innerHeight);

      spots.forEach(function(sp, i){
        var D = Math.min(w, h) * sp[2];
        var el = document.createElement("div");
        el.className = "cat-s";
        el.style.cssText = "width:" + D + "px;height:" + D + "px;--h:" + hues[i % hues.length];
        el.innerHTML = '<i class="cat-r"></i><i class="cat-r"></i><i class="cat-r"></i><i class="cat-r"></i><i class="cat-p"></i>';
        var dur = (14 + (i % 3) * 2.5) + "s";
        el.querySelectorAll(".cat-r").forEach(function(r, idx){
          r.style.animationDuration = dur;
          r.style.animationDelay = -(idx * 3.5 + i * 1.1) + "s";
        });
        layer.appendChild(el);
        items.push({ el: el, D: D, x: sp[0], y: sp[1], phase: i * 1.7 });
      });

      function move(){
        var sy = window.scrollY;
        items.forEach(function(o, i){
          var px = o.x * w - o.D / 2 + Math.sin(sy * 0.001 + o.phase) * 26;
          var py = o.y * h - o.D / 2 + Math.cos(sy * 0.001 + o.phase + i) * 22;
          o.el.style.transform = "translate3d(" + px.toFixed(1) + "px," + py.toFixed(1) + "px,0)";
        });
      }
      move();
      window.addEventListener("scroll", move, { passive: true });
    })();

    /* 5. VR */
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
        var N = isMobile ? 650 : 1100; pts = [];
        for (var i = 0; i < N; i++) {
          var y = 1 - 2 * (i + 0.5) / N;
          var r = Math.sqrt(Math.max(0, 1 - y * y));
          var th = i * 2.399963;
          pts.push([Math.cos(th) * r, y, Math.sin(th) * r]);
        }
      }
      function rs(){
        dpr = Math.min(devicePixelRatio || 1, 2);
        W = Math.max(1, layer.clientWidth || slide.clientWidth || window.innerWidth);
        H = Math.max(1, layer.clientHeight || slide.clientHeight || window.innerHeight);
        cv.width = W * dpr; cv.height = H * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        R = Math.max(W, H) * 0.42;
        cx = W * 0.5; cy = H * 0.5;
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
          rot += 0.0022;
          tx += ((my - 0.5) * 0.65 - tx) * 0.04;
          ty += ((mx - 0.5) * 0.85 - ty) * 0.04;
          ctx.clearRect(0, 0, W, H);
          var g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.35);
          g.addColorStop(0, "rgba(42,82,152,.22)");
          g.addColorStop(0.6, "rgba(124,92,255,.08)");
          g.addColorStop(1, "rgba(4,6,14,0)");
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          var ya = rot + ty + sy * 0.0012, xa = 0.35 + tx;
          var cYa = Math.cos(ya), sYa = Math.sin(ya), cXa = Math.cos(xa), sXa = Math.sin(xa);
          for (var i = 0; i < pts.length; i++) {
            var p = pts[i];
            var x1 = p[0] * cYa + p[2] * sYa, z1 = -p[0] * sYa + p[2] * cYa;
            var y2 = p[1] * cXa - z1 * sXa, z2 = p[1] * sXa + z1 * cXa;
            var f = 3 / (3 - z2), d = Math.max(0, Math.min(1, (z2 + 1.5) / 3));
            var al = 0.07 + 0.52 * d * d;
            ctx.fillStyle = "hsla(" + (205 + d * 70) + ",85%," + (42 + d * 30) + "%," + al + ")";
            ctx.beginPath();
            ctx.arc(cx + x1 * R * f, cy + y2 * R * f, (0.6 + 1.65 * d) * f, 0, 6.2832);
            ctx.fill();
          }
        }
        if (!reducedMotion) raf = requestAnimationFrame(frame);
      }
      rs(); frame();
      window.addEventListener("resize", rs, { passive: true });
      window.addEventListener("scroll", onScroll, { passive: true });
      slide.addEventListener("pointermove", onMove, { passive: true });
    })();
  })();

  /* Hub Controller + Setas Esquerda/Direita */
  var track = document.getElementById("hub-track");
  var tabs = document.querySelectorAll(".hub-tab");
  var dots = document.querySelectorAll(".dot-ind");
  var navSlideLinks = document.querySelectorAll(".nav-links a[data-slide]");
  var prevBtn = document.getElementById("hub-prev");
  var nextBtn = document.getElementById("hub-next");
  var currentSlide = 0;
  var totalSlides = 5;

  function goToSlide(idx, shouldScroll, fromMobileNav) {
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
    if (shouldScroll) {
      if (window.innerWidth <= 900 || fromMobileNav) {
        var ids = ["identite", "websites", "social", "ia", "vr"];
        var targetSlide = document.getElementById(ids[currentSlide]);
        if (targetSlide) {
          var headerOffset = 84;
          var y = targetSlide.getBoundingClientRect().top + window.scrollY - headerOffset;
          window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
        }
      } else {
        var viewport = document.getElementById("hub-viewport");
        if (viewport) {
          var topY = viewport.getBoundingClientRect().top + window.scrollY - 76;
          window.scrollTo({ top: Math.max(0, topY), behavior: "smooth" });
        }
      }
    }
  }

  tabs.forEach(function(tab){
    tab.addEventListener("click", function(){
      goToSlide(parseInt(tab.getAttribute("data-slide"), 10), true, false);
    });
  });

  dots.forEach(function(dot){
    dot.addEventListener("click", function(){
      goToSlide(parseInt(dot.getAttribute("data-slide"), 10), false, false);
    });
  });

  navSlideLinks.forEach(function(link){
    link.addEventListener("click", function(e){
      e.preventDefault();
      var idx = parseInt(link.getAttribute("data-slide"), 10);
      var isMobileView = window.innerWidth <= 900;
      closeMobileMenu();
      goToSlide(idx, true, isMobileView);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function(){
      goToSlide(currentSlide - 1, false, false);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function(){
      goToSlide(currentSlide + 1, false, false);
    });
  }

  window.addEventListener("resize", function(){
    if (track) {
      track.style.transform = window.innerWidth > 900 ? "translateX(-" + (currentSlide * 100) + "%)" : "none";
    }
    if (window.innerWidth > 900) closeMobileMenu();
  }, { passive: true });

  /* Scroll Reveal */
  var revealElements = document.querySelectorAll(".reveal-up, .reveal-scale");
  if (typeof IntersectionObserver !== "undefined") {
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -30px 0px" });
    revealElements.forEach(function(el){ observer.observe(el); });
  } else {
    revealElements.forEach(function(el){ el.classList.add("is-visible"); });
  }

  /* Contact Form Handler */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");

  if (form) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();
      if (statusEl) {
        statusEl.className = "form-status";
        statusEl.textContent = "Envoi en cours...";
      }
      if (submitBtn) submitBtn.disabled = true;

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
          if (statusEl) {
            statusEl.classList.add("success");
            statusEl.textContent = "Merci ! Votre message a bien été envoyé.";
          }
          form.reset();
        } else {
          var apiError = (data && Array.isArray(data.errors) && data.errors.length)
            ? data.errors.map(function(errItem) { return errItem.message; }).join(" ")
            : (data && data.error ? data.error : "Erreur lors de l'envoi.");
          throw new Error(apiError);
        }
      } catch (err) {
        if (statusEl) {
          statusEl.classList.add("error");
          statusEl.textContent = (err && err.message)
            ? err.message + " — Vous pouvez aussi écrire à contact@ygordiogenes.com"
            : "Une erreur est survenue. Vous pouvez aussi écrire à contact@ygordiogenes.com";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* Botão Voltar ao Topo */
  var scrollTopBtn = document.getElementById("scroll-top-btn");
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", function(e){
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* Partículas no Footer */
  (function(){
    var footer = document.querySelector(".footer");
    var cv = document.getElementById("footer-particles");
    if (!footer || !cv) return;
    var ctx = cv.getContext("2d");
    if (!ctx) return;

    var W = 0, H = 0, pts = [], rafId = 0;
    var pointer = { x: -999, y: -999 };
    var still = matchMedia("(prefers-reduced-motion:reduce)").matches;
    var footerVisible = false;

    function resize(){
      var rect = footer.getBoundingClientRect();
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
      if (still || document.hidden || !footerVisible) return;
      drawFrame();
      rafId = requestAnimationFrame(loop);
    }

    function startLoop(){
      if (!rafId && !still && !document.hidden && footerVisible) {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    if (typeof ResizeObserver !== "undefined") {
      new ResizeObserver(resize).observe(footer);
    } else {
      addEventListener("resize", resize, { passive: true });
    }

    if (typeof IntersectionObserver !== "undefined") {
      var footerObs = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          footerVisible = entry.isIntersecting;
          if (footerVisible) startLoop();
        });
      }, { threshold: 0.01 });
      footerObs.observe(footer);
    } else {
      footerVisible = true;
      startLoop();
    }

    document.addEventListener("visibilitychange", function(){
      if (!document.hidden) startLoop();
    });

    footer.addEventListener("pointermove", function(e){
      var rect = footer.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    }, { passive: true });

    footer.addEventListener("pointerleave", function(){
      pointer.x = -999;
      pointer.y = -999;
    });
  })();
});
