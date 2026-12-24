// =========================================================
// ydio — Blueprint Light-Grid BG, Hub, Category BGs, Form
// =========================================================
function ydAnimate(el, draw){
  var raf = 0, last = 0, visible = false;
  var still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function loop(now){
    raf = requestAnimationFrame(loop);
    if (last && now - last < 42) return;
    var dt = last ? Math.min((now - last) / 1000, 0.1) : 0;
    last = now;
    draw(dt);
  }
  function refresh(){
    var run = visible && !document.hidden && !still;
    if (run && !raf) { last = 0; raf = requestAnimationFrame(loop); }
    else if (!run && raf) { cancelAnimationFrame(raf); raf = 0; }
  }
  new IntersectionObserver(function(entries){
    visible = entries[entries.length - 1].isIntersecting;
    refresh();
  }).observe(el);
  document.addEventListener("visibilitychange", refresh);
}
function ydRatio(){ return innerWidth > 900 ? 1 : Math.min(window.devicePixelRatio || 1, 2); }

(function(){
  var root = document.documentElement;
  var bar = document.getElementById('bar');
  var navbar = document.getElementById('navbar');

  addEventListener('scroll', function(){
    var y = scrollY;
    if (bar && innerWidth <= 768) {
      var h = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    }
    if (navbar) {
      if (y > 40 || innerWidth > 900) navbar.classList.add('scrolled');
      else navbar.classList.remove('scrolled');
    }
  }, { passive: true });

  var bg = document.getElementById('bg');
  var m = document.getElementById('m');
  if (bg && m) {
    var W = 0, H = 0, C = 56, paused = false;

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
        d.style.animationDuration = (7 + Math.random() * 6) + 's';
        d.style.animationDelay = '-' + (Math.random() * 10) + 's';
        m.appendChild(d);
      }
    }

    document.addEventListener('visibilitychange', function(){
      paused = document.hidden;
      bg.classList.toggle('is-paused', paused);
    });

    addEventListener('resize', function(){
      if (innerWidth !== W) build();
    }, { passive: true });

    build();
  }
})();

document.addEventListener("DOMContentLoaded", function(){
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  function triggerIntro(){
    document.body.classList.add("is-loaded");
  }
  if (document.readyState === "complete") {
    requestAnimationFrame(triggerIntro);
  } else {
    window.addEventListener("load", function(){ requestAnimationFrame(triggerIntro); }, { once: true });
    requestAnimationFrame(function(){ requestAnimationFrame(triggerIntro); });
  }

  /* Hero Scroll Arrow */
  var scrollArrow = document.getElementById("hero-scroll-arrow");
  if (scrollArrow) {
    scrollArrow.addEventListener("click", function(e){
      var target = document.getElementById(window.innerWidth > 900 ? "hub-viewport" : "expertises");
      if (target) {
        e.preventDefault();
        var offset = window.innerWidth > 900 ? 76 : 68;
        var y = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      }
    });
  }

  /* Mobile Menu Toggle */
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

  function closeMobileMenu(){ setMobileMenuState(false); }

  if (navToggle && navLinks && !navToggle.dataset.ydBound) {
    navToggle.dataset.ydBound = "1";
    navToggle.addEventListener("click", function(e){
      e.preventDefault();
      e.stopPropagation();
      setMobileMenuState(!navLinks.classList.contains("open"));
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

  if (navLinks) {
    navLinks.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener("click", closeMobileMenu);
    });
  }

  /* Backgrounds personalizados por categoria */
  (function initCategoryBackgrounds(){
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

      var HOLD = 8, MORPH = 4.5, INTENSITY = 1;
      var W = 0, H = 0, dots = [], codes = [], time = 0;
      function rand(a,b){ return a + Math.random()*(b-a); }
      function lerp(a,b,t){ return a + (b-a)*t; }
      function ease(t){ return t<.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2; }

      function resize(){
        var dpr = ydRatio();
        W = Math.max(1, layer.clientWidth || slide.clientWidth || window.innerWidth);
        H = Math.max(1, layer.clientHeight || slide.clientHeight || window.innerHeight);
        cv.width = W*dpr; cv.height = H*dpr;
        ctx.setTransform(dpr,0,0,dpr,0,0);
        var n = Math.min(40, Math.round(W*H/30000));
        dots = Array.from({length:n}, function(){ return {x:rand(0,W), y:rand(0,H), vx:rand(-4,4), vy:rand(-4,4)}; });
        codes = Array.from({length: W<700 ? 6 : 12}, function(_,i){
          return {t:opts.symbols[i % opts.symbols.length], x:rand(0,W), y:rand(0,H), v:rand(2,5.5), s:rand(12,17), p:rand(0,6)};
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
          ctx.fillStyle = 'rgba(165,180,252,' + ((W > 900 ? .13 : .3) + .07*Math.sin(time*.35 + c.p)) + ')';
          ctx.fillText(c.t, c.x, c.y);
        }
      }

      function drawGuides(x,y,w,h,alpha){
        if (alpha <= .01) return;
        var cx = x+w/2, cy = y+h*.36;
        ctx.save(); ctx.globalAlpha *= alpha; ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(165,180,252,.22)';
        ctx.setLineDash([4,6]); ctx.lineDashOffset = -time*3;
        [.17,.24,.31].forEach(function(r){ ctx.beginPath(); ctx.arc(cx,cy,w*r,0,Math.PI*2); ctx.stroke(); });
        ctx.beginPath(); ctx.moveTo(x,cy); ctx.lineTo(x+w,cy); ctx.moveTo(cx,y); ctx.lineTo(cx,y+h*.58); ctx.stroke();
        ctx.restore();
      }

      function drawMark(x,y,w,h){
        var r = Math.min(w,h)/2, cx = x+w/2, cy = y+h/2;
        var g = ctx.createLinearGradient(x,y,x+w,y+h);
        g.addColorStop(0,'rgba(139,92,246,.75)'); g.addColorStop(1,'rgba(37,99,235,.65)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx,cy,r,0,Math.PI*2); ctx.fill();
      }

      function cropMarks(x,y,w,h){
        ctx.strokeStyle = 'rgba(165,180,252,.35)'; ctx.lineWidth = 1; ctx.beginPath();
        [[-1],[1]].forEach(function(sxArr){
          var sx = sxArr[0], px = sx < 0 ? x : x+w;
          [[-1],[1]].forEach(function(syArr){
            var sy = syArr[0], py = sy < 0 ? y : y+h;
            ctx.moveTo(px+sx*8,py); ctx.lineTo(px+sx*24,py); ctx.moveTo(px,py+sy*8); ctx.lineTo(px,py+sy*24);
          });
        });
        ctx.stroke();
      }

      function drawMorph(){
        var list = opts.items, step = HOLD + MORPH;
        var i = Math.floor(time/step) % list.length, local = time % step;
        var t = local > HOLD ? ease((local-HOLD)/MORPH) : 0;
        var A = list[i], B = list[(i+1) % list.length];
        var wide = W > 900;
        var maxW = wide ? W * 0.24 : W * 0.36, maxH = wide ? H * 0.27 : H * 0.12;
        function dim(D){ var h = Math.min(maxH, maxW/D.ratio) * D.size; return [h*D.ratio, h]; }
        var dimA = dim(A), dimB = dim(B), w = lerp(dimA[0], dimB[0], t), h = lerp(dimA[1], dimB[1], t);
        var cx = wide ? Math.max(w * 0.5 + 36, W * 0.17) : Math.max(w * 0.5 + 18, W * 0.23);
        var cy = wide ? Math.max(h * 0.5 + 88, H * 0.20) : h * 0.5 + 12;
        var x = cx - w/2, y = cy - h/2;

        ctx.save(); ctx.globalAlpha = (wide ? 0.85 : 0.65) * INTENSITY;
        rect(x,y,w,h, opts.isIdentity ? 8 : 16);
        ctx.fillStyle = opts.isIdentity ? 'rgba(10,8,32,.56)' : 'rgba(10,8,32,.52)'; ctx.fill();
        ctx.strokeStyle = 'rgba(167,139,250,.48)'; ctx.lineWidth = 1.4; ctx.stroke();

        if (opts.isIdentity) {
          cropMarks(x,y,w,h);
          drawGuides(x,y,w,h, lerp(A.guides,B.guides,t));
          A.b.forEach(function(a,k){
            var b = B.b[k], tk = Math.max(0, Math.min(1, t*1.3 - k*.03));
            var vals = a.map(function(v,n){ return lerp(v,b[n],tk); });
            var bx = x+vals[0]*w/100, by = y+vals[1]*h/100, bW = vals[2]*w/100, bH = vals[3]*h/100;
            if (bW < 1 || bH < 1) return;
            if (k === 0){ drawMark(bx,by,bW,bH); return; }
            rect(bx,by,bW,bH, vals[4]/100*Math.min(bW,bH) + 2*(vals[4]<10));
            ctx.fillStyle = opts.fills[k]; ctx.fill();
          });
        } else {
          A.b.forEach(function(a,k){
            var b = B.b[k], tk = Math.max(0, Math.min(1, t*1.3 - k*.033));
            rect(x+lerp(a[0],b[0],tk)/100*w, y+lerp(a[1],b[1],tk)/100*h, lerp(a[2],b[2],tk)/100*w, lerp(a[3],b[3],tk)/100*h, 6);
            ctx.fillStyle = k===5 ? 'rgba(124,58,237,.45)' : 'rgba(99,102,241,.16)'; ctx.fill();
          });
        }
        ctx.restore();
      }

      function draw(dt){
        ctx.clearRect(0,0,W,H);
        drawNetwork(dt); drawCodes(dt); drawMorph();
      }

      window.addEventListener('resize', resize, { passive: true });
      resize();
      if (window.ResizeObserver) new ResizeObserver(resize).observe(layer);
      ydAnimate(slide, function(dt){ time += dt; draw(dt); });
    }

    createCanvasMorphBg("identite", {
      isIdentity: true,
      symbols: ['Aa','CMYK','#6D28D9','Pantone','®','&','300 dpi','RGB','Ag','©'],
      fills: ['','rgba(196,181,253,.3)','rgba(147,160,255,.2)','rgba(67,56,202,.24)','rgba(147,160,255,.16)','rgba(147,160,255,.16)','rgba(124,58,237,.45)','rgba(139,92,246,.65)','rgba(59,130,246,.6)','rgba(30,58,138,.85)'],
      items: [
        { name:'logotipo · construction', ratio:1, size:.92, guides:1, b:[[33,19,34,34,50],[24,62,52,7,2],[32,73,36,2.5,1],[50,36,0,0,0],[50,80,0,0,0],[50,80,0,0,0],[50,84,0,0,0],[35,84,8,8,50],[46,84,8,8,50],[57,84,8,8,50]] },
        { name:'carte de visite · 85 × 55 mm', ratio:1.55, size:.82, guides:0, b:[[8,13,17,26.35,50],[8,52,42,9,2],[8,66,30,4,1],[68,0,32,100,0],[8,77,34,3.5,1],[8,85,27,3.5,1],[76,77,16,7,4],[76,13,4,6.2,50],[82,13,4,6.2,50],[88,13,4,6.2,50]] },
        { name:'flyer · A5', ratio:.707, size:1, guides:0, b:[[8,6,14,9.9,50],[26,8,44,3.4,2],[26,13,28,1.8,1],[0,21,100,40,0],[8,66,70,5,2],[8,74,84,2,1],[8,85,40,6.5,8],[68,87,6,4.24,50],[77,87,6,4.24,50],[86,87,6,4.24,50]] }
      ]
    });

    createCanvasMorphBg("websites", {
      isIdentity: false,
      symbols: ['</>','{ }','<div>','#','( )','@media','CSS','JS','<h1>','flex'],
      items: [
        { name:'desktop · 1440px', ratio:1.6, size:1, b:[[5,5,14,4],[68,5,27,4],[52,17,43,40],[5,21,40,8],[5,34,34,5],[5,46,17,8],[5,65,28,28],[36,65,28,28],[67,65,28,28]] },
        { name:'tablet · 768px', ratio:.75, size:.95, b:[[6,4,22,3],[70,4,24,3],[6,11,88,30],[6,45,70,5],[6,53,55,3],[6,59,30,5],[6,69,42,13],[52,69,42,13],[6,84,88,12]] },
        { name:'mobile · 390px', ratio:.49, size:.88, b:[[8,4,32,3],[80,4,12,3],[8,11,84,22],[8,36,80,4],[8,42,64,2.5],[8,47,46,5],[8,56,84,12],[8,70,84,12],[8,84,84,12]] }
      ]
    });

    (function setupSocial(){
      var slide = document.getElementById("social");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-social yd-bg-layer");
      var veil = document.createElement("div");
      veil.className = "yd-bg-veil";
      layer.appendChild(veil);
    })();

    (function setupIA(){
      var slide = document.getElementById("ia");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-ia yd-bg-layer");
      var hues = [205, 265, 185, 235, 275, 195];
      var spots = [[0.14, 0.22, 0.82], [0.84, 0.19, 0.72], [0.48, 0.76, 0.92], [0.24, 0.82, 0.68], [0.88, 0.72, 0.84], [0.62, 0.26, 0.64]];
      var items = [];
      var w = Math.max(360, layer.clientWidth || slide.clientWidth || window.innerWidth);
      var h = Math.max(480, layer.clientHeight || slide.clientHeight || window.innerHeight);

      spots.forEach(function(sp, i){
        var D = Math.min(w, h) * sp[2];
        var el = document.createElement("div");
        el.className = "cat-s";
        el.style.cssText = "width:" + D + "px;height:" + D + "px;--h:" + hues[i % hues.length];
        el.innerHTML = '<i class="cat-r"></i><i class="cat-r"></i><i class="cat-r"></i><i class="cat-r"></i><i class="cat-p"></i>';
        var dur = (18 + (i % 3) * 3) + "s";
        el.querySelectorAll(".cat-r").forEach(function(r, idx){
          r.style.animationDuration = dur;
          r.style.animationDelay = -(idx * 4.5 + i * 1.1) + "s";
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
      var onScreen = false, pending = 0;
      new IntersectionObserver(function(entries){ onScreen = entries[entries.length - 1].isIntersecting; }).observe(slide);
      window.addEventListener("scroll", function(){
        if (!onScreen || pending) return;
        pending = requestAnimationFrame(function(){ pending = 0; move(); });
      }, { passive: true });
    })();

    (function setupVR(){
      var slide = document.getElementById("vr");
      if (!slide) return;
      var layer = createLayer(slide, "cat-bg-vr yd-bg-layer");
      var cube = '<svg viewBox="0 0 100 100"><path d="M50 6L90 28V72L50 94L10 72V28ZM10 28L50 50L90 28M50 50V94"/></svg>';
      var globe = '<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44"/><ellipse cx="50" cy="50" rx="20" ry="44"/><ellipse cx="50" cy="50" rx="44" ry="16"/></svg>';
      var visor = '<svg viewBox="0 0 100 60"><path d="M6 14Q6 6 16 6H84Q94 6 94 14V42Q94 52 82 52H68Q61 52 57 44Q50 34 43 44Q39 52 32 52H18Q6 52 6 42Z"/><circle cx="29" cy="27" r="9"/><circle cx="71" cy="27" r="9"/></svg>';
      layer.innerHTML =
        '<span class="vr-shape s1">' + globe + '</span><span class="vr-shape s2">' + cube + '</span>' +
        '<span class="vr-shape s3">' + visor + '</span><span class="vr-shape s4">' + cube + '</span>' +
        '<span class="vr-word w1">360°</span><span class="vr-word w2">3D</span><span class="vr-word w3">XR</span>';
    })();
  })();

  /* Hub Controller */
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
    if (window.innerWidth <= 900) {
      scrollCarousel(currentSlide);
      markSlide(currentSlide);
      if (shouldScroll) {
        var section = document.getElementById("expertises");
        window.scrollTo({ top: section.getBoundingClientRect().top + window.scrollY - 68, behavior: "smooth" });
      }
      return;
    }
    if (track && window.innerWidth > 900) {
      track.style.transform = "translateX(-" + (currentSlide * 100) + "%)";
    }
    tabs.forEach(function(t, i){ t.classList.toggle("is-active", i === currentSlide); t.setAttribute("aria-selected", i === currentSlide ? "true" : "false"); });
    dots.forEach(function(d, i){ d.classList.toggle("is-active", i === currentSlide); });
    if (shouldScroll) {
      if (window.innerWidth <= 900 || fromMobileNav) {
        var ids = ["identite", "websites", "social", "ia", "vr"];
        var targetSlide = document.getElementById(ids[currentSlide]);
        if (targetSlide) {
          var y = targetSlide.getBoundingClientRect().top + window.scrollY - 84;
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

  var mTabs = document.querySelectorAll(".m-tab");
  var slides = document.querySelectorAll(".hub-slide");

  function markSlide(i){
    currentSlide = i;
    mTabs.forEach(function(t, k){ t.classList.toggle("is-active", k === i); });
    tabs.forEach(function(t, k){ t.classList.toggle("is-active", k === i); t.setAttribute("aria-selected", k === i ? "true" : "false"); });
    dots.forEach(function(d, k){ d.classList.toggle("is-active", k === i); });
  }
  function slideLeft(i){ return slides[i].offsetLeft - (track.clientWidth - slides[i].offsetWidth) / 2; }
  function scrollCarousel(i){ if (track) track.scrollTo({ left: slideLeft(i), behavior: "smooth" }); }

  mTabs.forEach(function(tab){ tab.addEventListener("click", function(){ goToSlide(parseInt(tab.getAttribute("data-slide"), 10), false, false); }); });
  if (track) {
    var swipeTimer = 0;
    track.addEventListener("scroll", function(){
      if (window.innerWidth > 900) return;
      clearTimeout(swipeTimer);
      swipeTimer = setTimeout(function(){
        var best = 0, dist = Infinity;
        slides.forEach(function(s, i){
          var d = Math.abs(slideLeft(i) - track.scrollLeft);
          if (d < dist) { dist = d; best = i; }
        });
        markSlide(best);
      }, 80);
    }, { passive: true });
  }

  tabs.forEach(function(tab){ tab.addEventListener("click", function(){ goToSlide(parseInt(tab.getAttribute("data-slide"), 10), true, false); }); });
  dots.forEach(function(dot){ dot.addEventListener("click", function(){ goToSlide(parseInt(dot.getAttribute("data-slide"), 10), false, false); }); });
  navSlideLinks.forEach(function(link){
    link.addEventListener("click", function(e){
      e.preventDefault();
      var idx = parseInt(link.getAttribute("data-slide"), 10);
      var isMobileView = window.innerWidth <= 900;
      closeMobileMenu();
      goToSlide(idx, true, isMobileView);
    });
  });

  if (prevBtn) prevBtn.addEventListener("click", function(){ goToSlide(currentSlide - 1, false, false); });
  if (nextBtn) nextBtn.addEventListener("click", function(){ goToSlide(currentSlide + 1, false, false); });

  window.addEventListener("resize", function(){
    if (track) {
      track.style.transform = window.innerWidth > 900 ? "translateX(-" + (currentSlide * 100) + "%)" : "none";
      if (window.innerWidth > 900) track.scrollLeft = 0;
    }
    if (window.innerWidth > 900) closeMobileMenu();
  }, { passive: true });

  /* Contact Form Handler */
  var form = document.getElementById("contact-form");
  var statusEl = document.getElementById("form-status");
  var submitBtn = document.getElementById("submit-btn");

  if (form) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();
      if (statusEl) { statusEl.className = "form-status"; statusEl.textContent = "Envoi en cours..."; }
      if (submitBtn) submitBtn.disabled = true;

      try {
        var endpoint = form.getAttribute("action") || "https://formspree.io/f/xwlbrqkq";
        var response = await fetch(endpoint, {
          method: "POST",
          headers: { "Accept": "application/json" },
          body: new FormData(form)
        });
        var data = await response.json().catch(function() { return {}; });
        if (response.ok) {
          if (statusEl) { statusEl.classList.add("success"); statusEl.textContent = "Merci ! Votre message a bien été envoyé."; }
          form.reset();
        } else {
          throw new Error((data && data.error) || "Erreur lors de l'envoi.");
        }
      } catch (err) {
        if (statusEl) {
          statusEl.classList.add("error");
          statusEl.textContent = (err && err.message ? err.message : "Une erreur est survenue.") + " — Vous pouvez aussi écrire à contact@ygordiogenes.com";
        }
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* Pausa fora da tela */
  if (typeof IntersectionObserver !== "undefined") {
    var pauser = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        entry.target.classList.toggle("is-offscreen", !entry.isIntersecting);
      });
    });
    document.querySelectorAll(".hero, .hub-slide, .showcase").forEach(function(el){ pauser.observe(el); });
  }
});

(function(){
  var ua = navigator.userAgent;
  if (/Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg|FxiOS|Android/.test(ua)) {
    document.documentElement.classList.add("is-safari");
  }
})();
