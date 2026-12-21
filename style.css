/* =========================================================
   ydio (YD IO) — True Full-Bleed Horizontal Hub (Desktop)
   + Mobile Responsive Fixes (<= 900px / <= 768px)
   ========================================================= */
:root {
  color-scheme: dark;
  --bg: #04060e;
  --ink: #eaf1ff;
  --mute: #93a3c4;
  --blue: #2a5298;
  --cy: #4cc9ff;
  --vi: #7c5cff;
  --line: rgba(120, 160, 255, 0.16);
  --bg-card: rgba(12, 18, 38, 0.72);
  --gradient-accent: linear-gradient(90deg, var(--cy), var(--vi));
  --font-display: 'Space Grotesk', sans-serif;
  --font-body: 'Inter', sans-serif;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  color: var(--ink);
  font-family: var(--font-body);
  overflow-x: clip;
  background:
    radial-gradient(ellipse at 10% 0%, #0b1633 0, transparent 55%),
    radial-gradient(ellipse at 95% 100%, #150f36 0, transparent 55%),
    var(--bg);
}

body {
  background: transparent;
  overflow-x: clip;
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  line-height: 1.55;
  isolation: isolate;
}

/* Global Blueprint Light-Grid Background */
#bg {
  position: fixed;
  inset: 0;
  z-index: -1;
  overflow: hidden;
  pointer-events: none;
  transform: translateZ(0);
}

#bg .g {
  position: absolute;
  inset: 0;
  -webkit-mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 20%, transparent 100%);
  mask-image: radial-gradient(ellipse 85% 75% at 50% 35%, #000 20%, transparent 100%);
}

#bg .m {
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  background-image:
    linear-gradient(rgba(130, 170, 255, 0.09) 1px, transparent 1px),
    linear-gradient(90deg, rgba(130, 170, 255, 0.09) 1px, transparent 1px);
  background-size: var(--c, 56px) var(--c, 56px);
}

#bg .b {
  position: absolute;
  top: -10%;
  left: 0;
  width: 45vmax;
  height: 120%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(76, 201, 255, 0.07) 40%,
    rgba(124, 92, 255, 0.08) 60%,
    transparent
  );
  transform: translate3d(-70vw, 0, 0) skewX(-18deg);
  animation: sw 18s ease-in-out infinite;
  will-change: transform;
}

@keyframes sw {
  0% { transform: translate3d(-60vw, 0, 0) skewX(-18deg); }
  100% { transform: translate3d(130vw, 0, 0) skewX(-18deg); }
}

#bg.is-paused .b {
  animation-play-state: paused;
}

#bar {
  position: fixed;
  top: 0;
  left: 0;
  height: 3px;
  width: 100%;
  transform-origin: 0 50%;
  transform: scaleX(0);
  background: linear-gradient(90deg, var(--cy), var(--vi));
  box-shadow: 0 0 14px var(--cy);
  z-index: 200;
  pointer-events: none;
}

@media (min-width: 769px) {
  #bar { display: none; }
}

.container {
  width: 92%;
  max-width: 1320px;
  margin: 0 auto;
  position: relative;
  z-index: 2;
}

/* Backdrop do menu mobile */
.nav-backdrop {
  position: fixed;
  inset: 0;
  z-index: 90;
  background: rgba(4, 6, 14, 0.72);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.nav-backdrop.is-open {
  opacity: 1;
  pointer-events: auto;
}

/* Navbar */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 100;
  height: 76px;
  padding: 0;
  display: flex;
  align-items: center;
  background: rgba(4, 6, 14, 0.96);
  border-bottom: 1px solid var(--line);
  transform: translateZ(0);
}

.nav-container {
  width: 92%;
  max-width: 1320px;
  height: 100%;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  position: relative;
  z-index: 102;
}

.nav-logo {
  flex: 0 0 auto;
  display: inline-flex;
  align-items: center;
}

.nav-logo img {
  height: 40px;
  width: auto;
  filter: brightness(0) invert(1) drop-shadow(0 0 10px rgba(76, 201, 255, 0.45));
  display: block;
}

.nav-logo-anim img {
  clip-path: inset(0 100% 0 0);
  opacity: 0;
  transform: translateX(-8px);
  transition:
    clip-path 0.85s cubic-bezier(0.22, 1, 0.36, 1),
    opacity 0.5s ease,
    transform 0.85s cubic-bezier(0.22, 1, 0.36, 1);
}

body.is-loaded .nav-logo-anim img {
  clip-path: inset(0 0 0 0);
  opacity: 1;
  transform: translateX(0);
}

.header-hub-slot {
  display: none;
  flex: 1 1 auto;
  justify-content: center;
  align-items: center;
  height: 100%;
  min-width: 0;
}

@media (min-width: 901px) {
  .header-hub-slot.is-active { display: flex; }
}

.nav-drawer-logo { display: none; }

.nav-links {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 0 0 auto;
}

.nav-links a {
  color: var(--mute);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.3s ease;
}

.nav-links a:hover {
  color: #fff;
  text-shadow: 0 0 12px var(--cy);
}

.nav-cta-group {
  display: flex;
  align-items: center;
  gap: 10px;
}

.btn-nav {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 8px 18px;
  border-radius: 999px;
  border: 1px solid rgba(76, 201, 255, 0.45);
  background: rgba(76, 201, 255, 0.12);
  color: #fff !important;
  font-family: var(--font-display);
  font-weight: 600;
  white-space: nowrap;
  transition: all 0.25s ease;
}

.btn-nav:hover {
  border-color: var(--cy);
  background: rgba(76, 201, 255, 0.22);
}

.btn-nav--ghost {
  background: transparent;
  border-color: rgba(124, 92, 255, 0.55);
}

.btn-nav--ghost:hover {
  border-color: var(--cy);
  background: rgba(124, 92, 255, 0.18);
}

@media (min-width: 901px) {
  .navbar .nav-links > a:not(.btn-nav) { display: none; }
}

.nav-toggle {
  display: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  width: 44px;
  height: 44px;
  border-radius: 14px;
  background: rgba(12, 20, 46, 0.88);
  border: 1px solid rgba(76, 201, 255, 0.32);
  cursor: pointer;
  z-index: 103;
  transition: all 0.28s ease;
}

.nav-toggle span {
  width: 20px;
  height: 2px;
  background: #fff;
  border-radius: 99px;
  transition: transform 0.32s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease, width 0.28s ease;
}

.nav-toggle span:nth-child(2) {
  width: 14px;
  align-self: flex-end;
  margin-right: 11px;
}

.nav-toggle.is-open {
  border-color: rgba(76, 201, 255, 0.72);
  background: rgba(76, 201, 255, 0.16);
}

.nav-toggle.is-open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.nav-toggle.is-open span:nth-child(2) { opacity: 0; width: 0; }
.nav-toggle.is-open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

/* Hero */
.hero {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 96px 0 36px;
  position: relative;
}

.hero-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100%;
}

.hero-logo-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 56px;
  width: 100%;
}

.logo-backlight {
  position: absolute;
  width: min(440px, 85vw);
  height: 180px;
  background: radial-gradient(circle, rgba(76, 201, 255, 0.35) 0%, rgba(124, 92, 255, 0.2) 45%, transparent 72%);
  filter: blur(36px);
  z-index: -1;
  opacity: 0;
  transition: opacity 1.1s ease 0.45s;
}

body.is-loaded .logo-backlight { opacity: 1; }

.logo-tech-frame {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: min(440px, 78vw);
}

.hero-logo {
  display: block;
  width: 100%;
  height: auto;
  filter: brightness(0) invert(1) drop-shadow(0 0 22px rgba(76, 201, 255, 0.45));
}

.hero-logo-ghost {
  opacity: 0.08;
  filter: brightness(0) invert(1) blur(1px);
}

.logo-tech-reveal {
  position: absolute;
  inset: 0;
  clip-path: inset(0 100% 0 0);
  opacity: 0;
  transform: scale(0.985);
  filter: blur(6px);
  transition:
    clip-path 1.75s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
    opacity 1.1s ease 0.2s,
    transform 1.75s cubic-bezier(0.16, 1, 0.3, 1) 0.2s,
    filter 1.6s ease 0.35s;
}

.logo-scan-beam {
  position: absolute;
  top: -8%;
  bottom: -8%;
  right: 0;
  width: 2px;
  background: linear-gradient(180deg, transparent, var(--cy) 25%, #fff 50%, var(--vi) 75%, transparent);
  box-shadow: 0 0 18px 4px rgba(76, 201, 255, 0.85);
  opacity: 0;
  pointer-events: none;
}

body.is-loaded .logo-tech-reveal {
  clip-path: inset(0 0 0 0);
  opacity: 1;
  transform: scale(1);
  filter: blur(0);
}

body.is-loaded .logo-scan-beam {
  animation: logoScanSweep 1.85s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
}

@keyframes logoScanSweep {
  0% { right: 100%; opacity: 0; }
  12% { opacity: 0.95; }
  82% { opacity: 0.85; }
  100% { right: -2%; opacity: 0; }
}

.hero-slogan {
  font-family: var(--font-display);
  font-size: clamp(2.3rem, 5.8vw, 4.3rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.08;
  margin-bottom: 18px;
}

.intro-sequence {
  position: relative;
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 0.24em;
  min-height: 1.25em;
}

.seq-left-group { display: inline-flex; align-items: baseline; gap: 0.24em; will-change: transform; }
.bulb-stage { position: absolute; display: inline-flex; align-items: center; justify-content: center; width: 1.15em; height: 1.15em; color: var(--cy); opacity: 0; transform: scale(0.6); pointer-events: none; }
.bulb-glow { position: absolute; width: 2.2em; height: 2.2em; border-radius: 50%; background: radial-gradient(circle, rgba(76, 201, 255, 0.72) 0%, rgba(124, 92, 255, 0.35) 45%, transparent 72%); filter: blur(10px); opacity: 0; }
.bulb-svg { width: 0.95em; height: 0.95em; filter: drop-shadow(0 0 14px rgba(76, 201, 255, 0.9)); }
.seq-word { opacity: 0; transform: translateY(10px); transition: opacity 0.45s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.seq-impact-wrap { position: relative; display: inline-flex; align-items: center; justify-content: center; }
.impact-shockwave { position: absolute; inset: -0.14em -0.28em; border-radius: 999px; border: 1.5px solid rgba(76, 201, 255, 0.72); box-shadow: 0 0 20px rgba(124, 92, 255, 0.55); opacity: 0; transform: scale(0.75); pointer-events: none; }

body.is-loaded .bulb-stage { animation: bulbCycle 1.35s ease forwards 2.05s; }
body.is-loaded .bulb-glow { animation: bulbGlowCycle 1.35s ease forwards 2.05s; }
body.is-loaded .seq-ideas { opacity: 1; transform: translateY(0); transition-delay: 2.95s; }
body.is-loaded .seq-in { opacity: 1; transform: translateY(0); transition-delay: 3.35s; }
body.is-loaded .seq-left-group { animation: leftRecoil 0.55s cubic-bezier(0.25, 0.9, 0.3, 1) 3.72s both; }
body.is-loaded .seq-impact { animation: impactHit 0.58s cubic-bezier(0.22, 1, 0.36, 1) forwards 3.7s; }
body.is-loaded .impact-shockwave { animation: shockRing 0.65s ease-out forwards 3.7s; }
body.is-loaded .seq-out { opacity: 1; transform: translateY(0); transition-delay: 4.15s; }

@keyframes bulbCycle { 0% { opacity: 0; transform: translateX(-2.6em) scale(0.65); } 25% { opacity: 1; transform: translateX(-2.6em) scale(1.08); } 65% { opacity: 1; transform: translateX(-2.6em) scale(1.16); } 100% { opacity: 0; transform: translateX(-2.6em) scale(0.45); } }
@keyframes bulbGlowCycle { 0% { opacity: 0; transform: scale(0.4); } 45% { opacity: 1; transform: scale(1.35); } 100% { opacity: 0; transform: scale(1.8); } }
@keyframes leftRecoil { 0% { transform: translateX(0); } 26% { transform: translateX(-3px); } 62% { transform: translateX(1.5px); } 100% { transform: translateX(0); } }
@keyframes impactHit { 0% { opacity: 0; transform: scale(1.32); filter: blur(4px); } 60% { opacity: 1; transform: scale(0.97); filter: blur(0); } 100% { opacity: 1; transform: scale(1); filter: blur(0); } }
@keyframes shockRing { 0% { opacity: 0.75; transform: scale(0.8); } 100% { opacity: 0; transform: scale(1.35); } }

.text-accent {
  background: var(--gradient-accent);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  filter: drop-shadow(0 0 18px rgba(76, 201, 255, 0.35));
}

.hero-subtitle {
  max-width: 660px;
  margin: 0 auto;
  font-size: clamp(0.98rem, 1.9vw, 1.14rem);
  color: var(--mute);
}

.hero-scroll-arrow {
  margin-top: 34px;
  width: 48px;
  height: 48px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: var(--cy);
  border: 1px solid rgba(76, 201, 255, 0.35);
  background: rgba(11, 18, 42, 0.78);
  text-decoration: none;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
  animation: heroArrowBob 2.2s ease-in-out infinite;
}

.hero-scroll-arrow:hover {
  transform: translateY(4px);
  color: #fff;
  border-color: rgba(76, 201, 255, 0.8);
  box-shadow: 0 0 24px rgba(76, 201, 255, 0.35);
}

@keyframes heroArrowBob {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(8px); }
}

/* Hub Horizontal (Desktop) */
.section { padding: 72px 0; position: relative; }
.hub-section { padding: 0; display: flex; flex-direction: column; width: 100%; position: relative; scroll-margin-top: 76px; }

.hub-menu-wrap.is-docked {
  position: relative;
  display: flex;
  width: fit-content;
  max-width: 100%;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 5px 10px;
  margin: 0;
  border-radius: 999px;
  background: linear-gradient(145deg, rgba(16, 26, 58, 0.94), rgba(8, 13, 30, 0.96));
  border: 1px solid rgba(76, 201, 255, 0.52);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.45), 0 0 22px rgba(76, 201, 255, 0.2);
  overflow: hidden;
  transform: translateZ(0);
}

.hub-tab {
  position: relative;
  z-index: 2;
  padding: 8px 20px;
  border-radius: 999px;
  border: 1px solid transparent;
  background: transparent;
  color: #a9b8d8;
  font-family: var(--font-display);
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
}

.hub-tab:hover { color: #fff; background: rgba(76, 201, 255, 0.1); border-color: rgba(76, 201, 255, 0.28); }
.hub-tab.is-active {
  color: #fff;
  background: linear-gradient(135deg, rgba(42, 82, 152, 0.78), rgba(124, 92, 255, 0.6), rgba(76, 201, 255, 0.45));
  border-color: rgba(76, 201, 255, 0.68);
}

.hub-controls-top { display: flex; justify-content: center; padding: 14px 16px 12px; }
.hub-progress-dots { display: flex; gap: 8px; }
.dot-ind { width: 8px; height: 8px; border-radius: 999px; background: rgba(147, 163, 196, 0.35); cursor: pointer; }
.dot-ind.is-active { width: 26px; background: linear-gradient(90deg, var(--cy), var(--vi)); }

.hub-viewport {
  position: relative;
  width: 100%;
  height: 100svh;
  min-height: 640px;
  max-height: 1080px;
  overflow: hidden;
  border-top: 1px solid rgba(76, 201, 255, 0.2);
  border-bottom: 1px solid rgba(76, 201, 255, 0.2);
  background: rgba(4, 6, 14, 0.82);
  scroll-margin-top: 76px;
  transform: translateZ(0);
}

.hub-track { display: flex; height: 100%; width: 100%; transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1); will-change: transform; }
.hub-slide { position: relative; flex: 0 0 100%; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; overflow: hidden; contain: layout style paint; }

.hub-nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  z-index: 20;
  width: 52px;
  height: 52px;
  border-radius: 999px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #eaf1ff;
  background: linear-gradient(145deg, rgba(12, 20, 46, 0.88), rgba(6, 10, 24, 0.92));
  border: 1px solid rgba(76, 201, 255, 0.42);
  cursor: pointer;
}

.hub-nav-prev { left: 22px; }
.hub-nav-next { right: 22px; }
.hub-nav-arrow:hover { color: #fff; border-color: rgba(76, 201, 255, 0.88); transform: translateY(-50%) scale(1.06); }

.slide-inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1920px;
  height: 100%;
  padding: clamp(32px, 4.5vh, 68px) clamp(76px, 7vw, 128px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.split-layout { display: grid; grid-template-columns: 1.08fr 1fr; gap: clamp(28px, 4vw, 68px); align-items: center; width: 100%; }
.split-layout.reverse { grid-template-columns: 1fr 1.08fr; }
.split-layout.reverse .split-content { order: 2; }
.split-content { display: flex; flex-direction: column; min-width: 0; }

.section-tag { display: inline-block; font-family: var(--font-display); font-size: 0.85rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--cy); margin-bottom: 10px; }
.section-title { font-family: var(--font-display); font-size: clamp(1.95rem, 3.4vw, 3.2rem); font-weight: 700; line-height: 1.12; margin-bottom: 14px; }
.lead-text { font-size: clamp(1.05rem, 1.45vw, 1.26rem); color: #e2e8f0; margin-bottom: 12px; font-weight: 500; }
.body-text { color: var(--mute); font-size: clamp(0.95rem, 1.2vw, 1.08rem); margin-bottom: 18px; }

.feature-pills { display: flex; flex-wrap: wrap; gap: 10px; }
.pill { padding: 8px 16px; border-radius: 999px; font-size: 0.88rem; background: rgba(76, 201, 255, 0.12); border: 1px solid rgba(76, 201, 255, 0.34); color: #bae6fd; }

.tech-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }
.tech-list li { position: relative; padding-left: 24px; color: #cbd5e1; font-size: clamp(0.96rem, 1.2vw, 1.08rem); }
.tech-list li::before { content: '▹'; position: absolute; left: 0; color: var(--cy); font-weight: bold; }

/* Visuals */
.split-visual { width: 100%; min-width: 0; display: flex; align-items: center; justify-content: center; }
.identity-kit { display: flex; flex-direction: column; gap: 14px; width: 100%; max-width: 540px; }
.id-card { background: rgba(12, 18, 38, 0.9); border: 1px solid var(--line); border-radius: 18px; padding: 16px 20px; }
.id-badge { display: inline-block; font-family: var(--font-display); font-size: 0.72rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--cy); margin-bottom: 8px; }
.id-logo-box { text-align: center; border-color: rgba(76, 201, 255, 0.38); }
.id-logo-preview { display: flex; align-items: center; justify-content: center; gap: 14px; padding: 6px 0; flex-wrap: wrap; }
.id-mark-img { height: 42px; width: auto; object-fit: contain; display: block; filter: drop-shadow(0 0 12px rgba(76, 201, 255, 0.35)); }
.id-brand-name { font-family: var(--font-display); font-size: 1.55rem; font-weight: 700; letter-spacing: 0.14em; color: #fff; }
.id-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.id-palette { display: flex; align-items: center; gap: 10px; padding-top: 4px; }
.p-dot { width: 32px; height: 32px; border-radius: 50%; border: 2px solid rgba(255, 255, 255, 0.22); animation: pulseDot 3s ease-in-out infinite; }
.p-dot.c1 { background: #2a5298; } .p-dot.c2 { background: #4cc9ff; animation-delay: .4s; } .p-dot.c3 { background: #7c5cff; animation-delay: .8s; }
@keyframes pulseDot { 0%,100%{transform:scale(1)} 50%{transform:scale(1.16)} }
.id-font-sample { display: flex; align-items: baseline; gap: 10px; }
.id-font-sample strong { font-family: var(--font-display); font-size: 1.75rem; color: #fff; line-height: 1; }
.id-font-sample small { color: var(--mute); font-size: 0.8rem; }
.id-apps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.app-mock { background: rgba(4, 6, 14, 0.78); border: 1px solid rgba(120, 160, 255, 0.22); border-radius: 12px; padding: 12px 8px 8px; display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 8px; min-height: 88px; }
.app-mock small { font-size: 0.68rem; color: var(--mute); text-align: center; }
.mini-logo-dot { width: 14px; height: 14px; border-radius: 4px; background: linear-gradient(135deg, #4cc9ff, #7c5cff); }
.mini-lines { width: 80%; display: flex; flex-direction: column; gap: 4px; }
.mini-lines span { height: 4px; border-radius: 3px; background: rgba(234, 241, 255, 0.22); }
.mini-lines span:last-child { width: 60%; }
.mini-img { width: 78%; height: 22px; border-radius: 5px; background: linear-gradient(90deg, rgba(76, 201, 255, 0.25), rgba(124, 92, 255, 0.35)); }
.mini-bag-handle { width: 18px; height: 8px; border: 2px solid rgba(234, 241, 255, 0.45); border-bottom: none; border-radius: 8px 8px 0 0; margin-bottom: -4px; }

.devices-stage { position: relative; height: 350px; width: 100%; max-width: 560px; }
.device-desktop, .device-tablet, .device-mobile { position: absolute; background: rgba(10, 16, 34, 0.94); border: 1px solid rgba(76, 201, 255, 0.4); border-radius: 14px; overflow: hidden; box-shadow: 0 20px 45px rgba(0, 0, 0, 0.55); }
.device-desktop { width: 82%; height: 240px; top: 14px; left: 0; z-index: 1; animation: floatDev1 6s ease-in-out infinite; }
.device-tablet { width: 42%; height: 194px; bottom: 14px; right: 16%; z-index: 2; border-color: rgba(124, 92, 255, 0.55); animation: floatDev2 5.2s ease-in-out infinite; }
.device-mobile { width: 24%; height: 168px; bottom: 24px; right: 0; z-index: 3; border-radius: 18px; border-color: rgba(76, 201, 255, 0.75); animation: floatDev3 4.4s ease-in-out infinite; }
@keyframes floatDev1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
@keyframes floatDev2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
@keyframes floatDev3 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
.dev-bar { height: 24px; background: rgba(4, 6, 14, 0.85); border-bottom: 1px solid var(--line); display: flex; align-items: center; gap: 5px; padding: 0 10px; }
.dev-bar .dot { width: 7px; height: 7px; border-radius: 50%; }
.dev-bar .dot.r { background: #ff5f56; } .dev-bar .dot.y { background: #ffbd2e; } .dev-bar .dot.g { background: #27c93f; }
.dev-url { margin-left: 8px; font-size: 0.65rem; color: var(--mute); background: rgba(255, 255, 255, 0.06); padding: 2px 10px; border-radius: 99px; }
.dev-bar.mini { height: 14px; justify-content: center; }
.dev-bar.mini .cam { width: 4px; height: 4px; border-radius: 50%; background: rgba(120, 160, 255, 0.4); }
.notch { width: 38%; height: 8px; background: #04060e; border-radius: 0 0 6px 6px; margin: 0 auto; }
.dev-screen { padding: 12px; display: flex; flex-direction: column; gap: 10px; }
.mock-hero { height: 60px; border-radius: 8px; background: linear-gradient(120deg, rgba(42, 82, 152, 0.65), rgba(124, 92, 255, 0.45), rgba(76, 201, 255, 0.35)); }
.mock-hero.sm { height: 44px; } .mock-hero.xs { height: 36px; }
.mock-lines { display: flex; flex-direction: column; gap: 5px; }
.mock-lines span { height: 6px; border-radius: 4px; background: rgba(234, 241, 255, 0.2); }
.mock-lines span:nth-child(2) { width: 65%; }
.mock-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 4px; }
.mock-cards div, .mock-grid-2 div { height: 56px; border-radius: 8px; background: rgba(76, 201, 255, 0.12); border: 1px solid rgba(76, 201, 255, 0.2); }
.mock-grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
.mock-grid-2 div { height: 40px; }
.mock-btn { height: 18px; width: 72%; border-radius: 99px; background: linear-gradient(90deg, var(--cy), var(--vi)); margin-top: 6px; }

.social-grid-2x2 { display: grid; grid-template-columns: repeat(2, minmax(140px, 196px)); gap: 20px; justify-content: center; width: 100%; }
.social-tile { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; width: 100%; min-height: 152px; padding: 20px; border-radius: 26px; background: rgba(12, 18, 38, 0.86); border: 1px solid var(--line); font-family: var(--font-display); font-size: 0.96rem; font-weight: 500; animation: floatIcon 4.8s ease-in-out infinite; }
.social-tile svg { width: 44px; height: 44px; }
.st-ig { color: #e1306c; border-color: rgba(225, 48, 108, 0.35); }
.st-tt { animation-delay: .4s; color: #4cc9ff; border-color: rgba(76, 201, 255, 0.35); }
.st-sc { animation-delay: .8s; color: #fffc00; border-color: rgba(255, 252, 0, 0.3); }
.st-fb { animation-delay: 1.6s; color: #60a5fa; border-color: rgba(96, 165, 250, 0.35); }
@keyframes floatIcon { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
.social-cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-top: 18px; }
.glass-card { padding: 18px 16px; border-radius: 18px; background: rgba(8, 13, 28, 0.92); border: 1px solid var(--line); }
.glass-card h3 { font-family: var(--font-display); font-size: 1.02rem; margin-bottom: 6px; }
.glass-card p { color: var(--mute); font-size: 0.86rem; }

.holo-orb { position: relative; width: 290px; height: 290px; display: flex; align-items: center; justify-content: center; }
.orb-ring { position: absolute; border-radius: 50%; border: 1.5px solid rgba(76, 201, 255, 0.5); }
.ring-1 { width: 100%; height: 100%; border-top-color: transparent; animation: spin 10s linear infinite; }
.ring-2 { width: 78%; height: 78%; border-bottom-color: transparent; border-color: rgba(124, 92, 255, 0.65); animation: spinReverse 7s linear infinite; }
.ring-3 { width: 56%; height: 56%; border-left-color: transparent; animation: spin 5s linear infinite; }
.orb-core { width: 104px; height: 104px; border-radius: 50%; background: var(--gradient-accent); display: flex; align-items: center; justify-content: center; font-family: var(--font-display); font-size: 2rem; font-weight: 700; color: #030712; box-shadow: 0 0 45px rgba(76, 201, 255, 0.8); }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes spinReverse { to { transform: rotate(-360deg); } }

.vr-frame { position: relative; width: 100%; max-width: 500px; height: 390px; border-radius: 30px; background: linear-gradient(145deg, rgba(12, 18, 38, 0.92), rgba(42, 82, 152, 0.35)); border: 1px solid rgba(76, 201, 255, 0.45); display: flex; flex-direction: column; align-items: center; justify-content: center; overflow: hidden; }
.vr-grid-bg {
  position: absolute;
  inset: -35%;
  background-image:
    linear-gradient(rgba(76, 201, 255, 0.16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(76, 201, 255, 0.16) 1px, transparent 1px);
  background-size: 28px 28px;
  transform: perspective(280px) rotateX(44deg) scale(1.45);
  transform-origin: center bottom;
  animation: vrGridDrift 9s linear infinite;
}
@keyframes vrGridDrift { 0% { background-position: 0 0, 0 0; } 100% { background-position: 0 56px, 28px 0; } }
.vr-visor-glow { position: relative; z-index: 2; color: var(--cy); animation: floatY 3.5s ease-in-out infinite; }
.vr-label { position: relative; z-index: 2; margin-top: 18px; font-family: var(--font-display); font-size: 1.25rem; font-weight: 700; letter-spacing: 0.28em; color: #e0f2fe; }
@keyframes floatY { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

/* Contact Section */
.contact-section {
  min-height: 100vh;
  min-height: 100svh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 96px 0;
}

.contact-stage { width: 100%; display: flex; justify-content: center; align-items: center; }
.contact-card {
  position: relative;
  overflow: hidden;
  width: 100%;
  max-width: 680px;
  display: flex;
  flex-direction: column;
  gap: 26px;
  padding: 40px 36px;
  border-radius: 28px;
  background: linear-gradient(155deg, rgba(255, 255, 255, 0.96) 0%, rgba(242, 246, 255, 0.94) 60%, rgba(232, 239, 255, 0.95) 100%);
  border: 1px solid rgba(255, 255, 255, 0.8);
  box-shadow: 0 28px 70px rgba(0, 0, 0, 0.45), 0 0 0 1px rgba(76, 201, 255, 0.25);
  color: #0b1426;
}

.contact-card .section-tag { color: #2563eb; margin-bottom: 6px; }
.contact-card .section-title { color: #0b1426; font-size: clamp(1.75rem, 2.8vw, 2.45rem); margin-bottom: 10px; }
.contact-card .body-text { color: #3b4b6b; margin-bottom: 0; }
.text-accent-light { background: linear-gradient(90deg, #1d4ed8, #6d28d9); -webkit-background-clip: text; background-clip: text; -webkit-text-fill-color: transparent; }
.contact-info, .contact-form { position: relative; z-index: 1; }
.contact-direct, .brand-signature { display: none; }
.contact-form { display: flex; flex-direction: column; gap: 14px; }
.form-group { display: flex; flex-direction: column; gap: 5px; }
.form-group label { font-size: 0.84rem; color: #1e293b; font-weight: 600; }
.form-group input, .form-group textarea {
  width: 100%;
  padding: 12px 15px;
  border-radius: 12px;
  border: 1px solid rgba(37, 99, 235, 0.24);
  background: rgba(255, 255, 255, 0.92);
  color: #0b1426;
  font-family: var(--font-body);
  font-size: 0.94rem;
}

.btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; padding: 14px 28px; border-radius: 999px; font-family: var(--font-display); font-weight: 600; font-size: 0.96rem; text-decoration: none; cursor: pointer; border: none; transition: all 0.32s ease; }
.btn-primary { background: linear-gradient(90deg, var(--blue), var(--vi), var(--cy)); background-size: 200% 100%; color: #fff; box-shadow: 0 10px 28px rgba(79, 70, 229, 0.28); }
.btn-full { width: 100%; }
.form-status { font-size: 0.9rem; text-align: center; min-height: 20px; }
.form-status.success { color: #15803d; }
.form-status.error { color: #b91c1c; }

/* Footer (Desktop) */
.footer {
  position: relative;
  overflow: visible;
  padding: 0;
  border-top: 1px solid var(--line);
  background: rgba(7, 11, 24, 0.94);
  z-index: 12;
}

.footer-particles { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none; overflow: hidden; }
.footer-content { position: relative; z-index: 1; width: 100%; display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; color: var(--mute); font-size: 0.9rem; }
.footer-author { display: flex; align-items: flex-end; gap: 18px; text-align: left; flex: 1 1 0; min-width: 0; }
.footer-avatar { position: relative; z-index: 3; flex: 0 0 auto; display: block; width: clamp(160px, 18vw, 270px); height: auto; object-fit: cover; margin-top: -64px; }
.footer-author-text { padding: 20px 0 calc(20px + env(safe-area-inset-bottom, 0px)); max-width: 440px; }
.footer-author-name { font-family: var(--font-display); font-size: clamp(1.35rem, 2.2vw, 1.9rem); font-weight: 700; line-height: 1.1; color: var(--ink); margin-bottom: 8px; }
.footer-author-bio { font-size: 0.92rem; line-height: 1.5; color: var(--mute); }
.footer-meta { flex: 1 1 0; min-width: 0; display: flex; flex-direction: column; align-items: flex-end; justify-content: flex-end; text-align: right; gap: 10px; padding: 28px clamp(20px, 3vw, 48px) calc(24px + env(safe-area-inset-bottom, 0px)); }
.footer-logo-wrap { display: flex; justify-content: flex-end; width: 100%; }
.footer-logo { display: block; max-width: 190px; width: 45vw; height: auto; filter: brightness(0) invert(1) drop-shadow(0 0 14px rgba(76, 201, 255, 0.35)); opacity: 0.92; }
.footer-copyright { text-align: right; background: transparent; border-top: none; }

/* =========================================================
   MOBILE FIXES (<= 900px) — Hub, Cards, Contact & Footer
   ========================================================= */
@media (max-width: 900px) {
  .hub-section {
    min-height: auto;
    padding: 28px 0 48px;
    display: block;
    scroll-margin-top: 76px;
  }

  .hub-controls-top,
  .header-hub-slot,
  .hub-nav-arrow {
    display: none !important;
  }

  .hub-viewport {
    position: static;
    width: 92%;
    max-width: 780px;
    height: auto;
    min-height: 0;
    max-height: none;
    margin: 0 auto;
    border: none;
    background: transparent;
    box-shadow: none;
    padding: 0;
    overflow: visible;
    transform: none;
  }

  .hub-track {
    display: flex;
    flex-direction: column;
    gap: 28px;
    height: auto;
    transform: none !important;
  }

  .hub-slide {
    position: relative;
    flex: none;
    width: 100%;
    padding: 24px 18px;
    height: auto;
    display: block;
    overflow: visible;
    border-radius: 24px;
    background: linear-gradient(160deg, rgba(12, 20, 46, 0.94), rgba(6, 10, 24, 0.97));
    border: 1px solid rgba(76, 201, 255, 0.24);
    box-shadow: 0 20px 44px rgba(0, 0, 0, 0.42);
    contain: none;
  }

  .slide-inner {
    width: 100%;
    height: auto;
    padding: 0;
    display: block;
  }

  .split-layout,
  .split-layout.reverse {
    display: flex;
    flex-direction: column;
    gap: 18px;
    align-items: stretch;
  }

  /* Evita bugs de order com display: contents; usa flex column com ordem explícita */
  .split-content {
    display: flex;
    flex-direction: column;
    gap: 12px;
    order: 2;
  }

  .split-visual {
    order: 1;
    width: 100%;
  }

  .slide-heading-group {
    text-align: center;
  }

  .section-title {
    font-size: clamp(1.55rem, 6.8vw, 2.15rem);
  }

  .devices-stage {
    height: 250px;
    max-width: 100%;
  }

  .device-desktop { width: 84%; height: 175px; top: 8px; left: 0; }
  .device-tablet { width: 44%; height: 145px; bottom: 8px; right: 16%; }
  .device-mobile { width: 26%; height: 128px; bottom: 14px; right: 0; }

  .id-row {
    grid-template-columns: 1fr;
  }

  .id-apps-grid {
    grid-template-columns: 1fr;
  }

  .social-cards {
    grid-template-columns: 1fr;
  }

  .vr-frame {
    height: 250px;
    max-width: 100%;
  }

  .contact-section {
    min-height: auto;
    padding: 56px 0 64px;
  }

  .contact-card {
    padding: 28px 20px;
    max-width: 100%;
    gap: 20px;
  }

  /* Footer Mobile: estrutura limpa em grid sem display: contents */
  .footer {
    overflow: hidden;
  }

  .footer-content {
    display: grid;
    grid-template-columns: minmax(128px, 42vw) 1fr;
    gap: 14px;
    padding: 28px 0 0;
    align-items: end;
  }

  .footer-logo-wrap {
    grid-column: 1 / -1;
    justify-content: center;
    margin-bottom: 4px;
  }

  .footer-logo {
    width: 150px;
    max-width: 56vw;
    margin: 0 auto;
  }

  .footer-author {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: minmax(128px, 42vw) 1fr;
    align-items: end;
    gap: 12px;
  }

  .footer-avatar {
    width: 100%;
    max-width: 185px;
    margin: 0;
    align-self: end;
  }

  .footer-author-text {
    padding: 0 14px 18px 0;
    max-width: none;
  }

  .footer-author-name {
    font-size: 1.25rem;
    margin-bottom: 6px;
  }

  .footer-author-bio {
    font-size: 0.85rem;
    line-height: 1.45;
  }

  .footer-meta {
    grid-column: 1 / -1;
    padding: 0;
    align-items: stretch;
    text-align: center;
    gap: 0;
  }

  .footer-meta .footer-logo-wrap {
    display: none;
  }

  .footer-copyright {
    width: 100%;
    text-align: center;
    background: #020308;
    border-top: 1px solid rgba(120, 160, 255, 0.14);
    padding: 14px 16px calc(16px + env(safe-area-inset-bottom, 0px));
    font-size: 0.82rem;
  }
}

/* =========================================================
   MOBILE DRAWER & HERO TWEAKS (<= 768px)
   ========================================================= */
@media (max-width: 768px) {
  .nav-toggle {
    display: flex;
  }

  .nav-drawer-logo {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 4px 0 14px;
    margin-bottom: 6px;
    border-bottom: 1px solid rgba(76, 201, 255, 0.2);
  }

  .nav-drawer-logo img {
    height: 34px;
    width: auto;
    filter: brightness(0) invert(1) drop-shadow(0 0 12px rgba(76, 201, 255, 0.45));
  }

  .nav-links {
    position: fixed;
    top: 0;
    right: -100%;
    width: 84%;
    max-width: 330px;
    height: 100vh;
    height: 100dvh;
    background: linear-gradient(165deg, rgba(9, 15, 36, 0.98), rgba(4, 6, 14, 0.99));
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    flex-direction: column;
    justify-content: flex-start;
    align-items: stretch;
    padding: 84px 22px 28px;
    gap: 8px;
    border-left: 1px solid rgba(76, 201, 255, 0.26);
    box-shadow: -24px 0 60px rgba(0, 0, 0, 0.7);
    transition: right 0.34s cubic-bezier(0.22, 1, 0.36, 1);
    z-index: 95;
    overflow-y: auto;
    -webkit-overflow-scrolling: touch;
  }

  .nav-links.open {
    right: 0;
  }

  .nav-links > a {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 12px 14px;
    border-radius: 12px;
    font-family: var(--font-display);
    font-size: 1rem;
    color: #dbe6ff;
    border: 1px solid rgba(120, 160, 255, 0.12);
    background: rgba(16, 26, 58, 0.45);
  }

  .nav-cta-group {
    flex-direction: column;
    margin-top: 8px;
    gap: 8px;
  }

  .btn-nav {
    width: 100%;
    padding: 12px 14px;
    border-radius: 12px;
  }

  .hero {
    min-height: auto;
    padding: 96px 0 44px;
  }

  .hero-logo-wrap {
    margin-bottom: 28px;
  }

  .logo-tech-frame {
    width: min(300px, 82vw);
  }

  .hero-slogan {
    font-size: clamp(1.9rem, 9.2vw, 2.75rem);
  }

  .hero-scroll-arrow {
    margin-top: 24px;
  }

  .social-grid-2x2 {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    max-width: 360px;
  }

  .social-tile {
    min-height: 112px;
    padding: 16px 12px;
    gap: 8px;
    border-radius: 18px;
  }

  .social-tile svg {
    width: 30px;
    height: 30px;
  }

  .holo-orb {
    width: 210px;
    height: 210px;
  }
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
