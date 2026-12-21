// =========================================================
// ydio — Global Particle Background, Horizontal Hub & Form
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

  /* partículas interativas */
  var cv = document.getElementById('bg'), x = cv.getContext('2d'), W, H, pts = [], m = { x: -999, y: -999 };
  function rs(){
    W = cv.width = innerWidth; H = cv.height = innerHeight;
    var n = Math.min(110, Math.floor(W * H / 14000));
    pts = [];
    for (var i = 0; i < n; i++) {
      pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .45, vy: (Math.random() - .5) * .45 });
    }
  }
  rs(); addEventListener('resize', rs);
  addEventListener('pointermove', function(e){ m.x = e.clientX; m.y = e.clientY; });
  addEventListener('pointerleave', function(){ m.x = m.y = -999; });

  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function dr(){
    x.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      var dx = m.x - p.x, dy = m.y - p.y, d = Math.hypot(dx, dy);
      if (d < 150) {
        p.x += dx * .012; p.y += dy * .012;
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

});

