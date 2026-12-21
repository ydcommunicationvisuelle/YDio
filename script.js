<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>YDio — ideas in. impact out.</title>

  <link rel="icon" type="image/png" sizes="32x32" href="ydio.png" />
  <link rel="icon" type="image/png" sizes="16x16" href="ydio.png" />
  <link rel="apple-touch-icon" href="ydio.png" />

  <meta name="description" content="ydio (YD IO) par Ygor Diogenes : Création et conseil en communication visuelle, développement de sites web responsifs, gestion des réseaux sociaux, Intelligence Artificielle et Réalité Virtuelle (VR)." />
  <meta name="theme-color" content="#04060e" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <!-- Scroll Progress Bar (top) -->
  <div id="bar" aria-hidden="true"></div>

  <!-- Global 3D Wireframe Symbols Background & Parallax Auras -->
  <canvas id="bg" aria-hidden="true"></canvas>
  <div class="aura a1" aria-hidden="true"></div>
  <div class="aura a2" aria-hidden="true"></div>

  <!-- Navigation -->
  <header class="navbar" id="navbar">
    <div class="nav-container">
      <a href="#hero" class="nav-logo" aria-label="ydio Accueil">
        <img src="ydio.png" alt="ydio logo" />
      </a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Menu">
        <span></span>
        <span></span>
        <span></span>
      </button>
      <nav class="nav-links" id="nav-links">
        <a href="#expertises" data-slide="0">Identité</a>
        <a href="#expertises" data-slide="1">Sites Web</a>
        <a href="#expertises" data-slide="2">Réseaux</a>
        <a href="#expertises" data-slide="3">IA</a>
        <a href="#expertises" data-slide="4">VR</a>
        <a href="#contact" class="btn-nav">Contact</a>
      </nav>
    </div>
  </header>

  <!-- Hero Section -->
  <section id="hero" class="hero">
    <div class="container hero-content">
      <div class="hero-logo-wrap">
        <div class="logo-backlight"></div>
        <img src="ydio.png" alt="ydio - Ygor Diogenes" class="hero-logo" />
      </div>
      <h1 class="hero-slogan reveal-up">
        ideas <span class="text-accent">in</span>. impact <span class="text-accent">out</span>.
      </h1>
      <p class="hero-subtitle reveal-up delay-1">
        Nous transformons vos idées en expériences visuelles, digitales et immersives à fort impact pour propulser votre marque dans le futur.
      </p>
    </div>
  </section>

  <!-- EXPERTISES — Horizontal Deck on Desktop, Classic Vertical on Mobile -->
  <section id="expertises" class="section hub-section">
    <div class="container">
      <!-- Centered Interactive Category Menu (Desktop Hub) -->
      <div class="hub-menu-wrap reveal-up" role="tablist" aria-label="Expertises">
        <button class="hub-tab is-active" data-slide="0" role="tab" aria-selected="true">Identité</button>
        <button class="hub-tab" data-slide="1" role="tab" aria-selected="false">Sites Web</button>
        <button class="hub-tab" data-slide="2" role="tab" aria-selected="false">Réseaux</button>
        <button class="hub-tab" data-slide="3" role="tab" aria-selected="false">IA</button>
        <button class="hub-tab" data-slide="4" role="tab" aria-selected="false">VR</button>
        <div class="hub-indicator" id="hub-indicator"></div>
      </div>

      <!-- Horizontal Track Controls (Desktop only) -->
      <div class="hub-controls">
        <div class="hub-progress-dots">
          <span class="dot-ind is-active" data-slide="0"></span>
          <span class="dot-ind" data-slide="1"></span>
          <span class="dot-ind" data-slide="2"></span>
          <span class="dot-ind" data-slide="3"></span>
          <span class="dot-ind" data-slide="4"></span>
        </div>
      </div>

      <!-- Viewport -->
      <div class="hub-viewport" id="hub-viewport">
        <div class="hub-track" id="hub-track">

          <!-- 1. Identité Visuelle -->
          <article class="hub-slide" id="identite" data-index="0">
            <div class="split-layout">
              <div class="split-content">
                <span class="section-tag">Logo & Identité Visuelle</span>
                <h2 class="section-title">Une image forte qui <span class="text-accent">capte l'attention</span></h2>
                <p class="lead-text">
                  Création et conseil en communication visuelle, optimisant la perception de votre marque par vos clients.
                </p>
                <p class="body-text">
                  De la conception de votre logo sur mesure à la définition de votre charte graphique (couleurs, typographies, univers visuel), chaque élément est pensé pour rendre votre marque immédiatement reconnaissable, mémorable et cohérente sur tous vos supports.
                </p>
                <div class="feature-pills">
                  <span class="pill">✦ Logos sur mesure</span>
                  <span class="pill">✦ Charte graphique</span>
                  <span class="pill">✦ Direction artistique</span>
                  <span class="pill">✦ Supports print & digital</span>
                </div>
              </div>

              <div class="split-visual">
                <div class="identity-kit">
                  <div class="id-card id-logo-box">
                    <span class="id-badge">Votre Logo</span>
                    <div class="id-logo-preview">
                      <div class="id-mark"></div>
                      <div class="id-brand-name">MARQUE</div>
                    </div>
                  </div>

                  <div class="id-row">
                    <div class="id-card id-colors-box">
                      <span class="id-badge">Couleurs</span>
                      <div class="id-palette">
                        <span class="p-dot c1"></span>
                        <span class="p-dot c2"></span>
                        <span class="p-dot c3"></span>
                      </div>
                    </div>

                    <div class="id-card id-typo-box">
                      <span class="id-badge">Typographie</span>
                      <div class="id-font-sample">
                        <strong>Aa</strong>
                        <small>Moderne & Lisible</small>
                      </div>
                    </div>
                  </div>

                  <div class="id-card id-apps-box">
                    <span class="id-badge">Partout la même identité</span>
                    <div class="id-apps-grid">
                      <div class="app-mock app-card">
                        <div class="mini-logo-dot"></div>
                        <div class="mini-lines"><span></span><span></span></div>
                        <small>Carte de visite</small>
                      </div>
                      <div class="app-mock app-post">
                        <div class="mini-logo-dot"></div>
                        <div class="mini-img"></div>
                        <small>Post Social</small>
                      </div>
                      <div class="app-mock app-bag">
                        <div class="mini-bag-handle"></div>
                        <div class="mini-logo-dot center"></div>
                        <small>Packaging</small>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- 2. Sites Web Responsifs -->
          <article class="hub-slide" id="websites" data-index="1">
            <div class="split-layout reverse">
              <div class="split-content">
                <span class="section-tag">Sites Web Responsifs</span>
                <h2 class="section-title">Des sites web modernes, rapides et <span class="text-accent">adaptés à chaque écran</span></h2>
                <p class="lead-text">
                  Développement de sites web responsifs adaptés à toutes les plateformes, renforçant la crédibilité et le style de votre entreprise.
                </p>
                <p class="body-text">
                  Que vos visiteurs naviguent sur ordinateur, tablette ou smartphone, votre site offre une expérience fluide, esthétique et orientée conversion. Des animations soignées, une navigation intuitive et un design pensé pour valoriser votre activité.
                </p>
                <ul class="tech-list">
                  <li>Design responsive Desktop, Tablette & Mobile</li>
                  <li>Interfaces modernes et animations fluides</li>
                  <li>Performance, rapidité et crédibilité professionnelle</li>
                </ul>
              </div>

              <div class="split-visual">
                <div class="devices-stage">
                  <div class="device-desktop">
                    <div class="dev-bar">
                      <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
                      <div class="dev-url">votre-marque.fr</div>
                    </div>
                    <div class="dev-screen">
                      <div class="mock-hero"></div>
                      <div class="mock-lines"><span></span><span></span></div>
                      <div class="mock-cards"><div></div><div></div><div></div></div>
                    </div>
                  </div>

                  <div class="device-tablet">
                    <div class="dev-bar mini"><span class="cam"></span></div>
                    <div class="dev-screen">
                      <div class="mock-hero sm"></div>
                      <div class="mock-grid-2"><div></div><div></div></div>
                      <div class="mock-lines sm"><span></span><span></span></div>
                    </div>
                  </div>

                  <div class="device-mobile">
                    <div class="notch"></div>
                    <div class="dev-screen">
                      <div class="mock-hero xs"></div>
                      <div class="mock-lines xs"><span></span><span></span></div>
                      <div class="mock-btn"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <!-- 3. Réseaux Sociaux -->
          <article class="hub-slide" id="social" data-index="2">
            <div class="social-inner">
              <div class="section-header compact">
                <span class="section-tag">Réseaux Sociaux</span>
                <h2 class="section-title">Connectez, engagez et <span class="text-accent">développez votre communauté</span></h2>
                <p class="section-desc">
                  Organisation et gestion des réseaux sociaux, promotion des bonnes relations avec les clients et prospection de nouveaux.
                </p>
              </div>

              <div class="social-showcase">
                <div class="social-tile st-ig" title="Instagram">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <circle cx="12" cy="12" r="4"/>
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/>
                  </svg>
                  <span>Instagram</span>
                </div>

                <div class="social-tile st-tt" title="TikTok">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.48V8.72a8.26 8.26 0 0 0 4.84 1.56V6.83a4.84 4.84 0 0 1-1.07-.14z"/>
                  </svg>
                  <span>TikTok</span>
                </div>

                <div class="social-tile st-sc" title="Snapchat">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12.2 2c2.8 0 5.1 2.1 5.1 5.2 0 .7-.1 1.5-.1 2.2 0 .2.2.4.4.4.3 0 .8-.2 1.1-.2.5 0 .9.3.9.7 0 .5-.6.9-1.4 1.2-.2.1-.4.3-.3.5.4 1.1 1.3 2.5 2.7 3.1.4.2.5.6.3.9-.2.3-.8.5-1.7.7-.2.1-.3.3-.3.6 0 .3-.2.5-.6.5-.4 0-.8-.1-1.3-.1-.7 0-1.3.2-2 .7-.8.6-1.6 1.1-2.8 1.1s-2-.5-2.8-1.1c-.7-.5-1.3-.7-2-.7-.5 0-.9.1-1.3.1-.4 0-.6-.2-.6-.5 0-.3-.1-.5-.3-.6-.9-.2-1.5-.4-1.7-.7-.2-.3-.1-.7.3-.9 1.4-.6 2.3-2 2.7-3.1.1-.2-.1-.4-.3-.5-.8-.3-1.4-.7-1.4-1.2 0-.4.4-.7.9-.7.3 0 .8.2 1.1.2.2 0 .4-.2.4-.4 0-.7-.1-1.5-.1-2.2C7.1 4.1 9.4 2 12.2 2z"/>
                  </svg>
                  <span>Snapchat</span>
                </div>

                <div class="social-tile st-fb" title="Facebook">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.77l-.44 2.89h-2.33v6.99A10 10 0 0 0 22 12z"/>
                  </svg>
                  <span>Facebook</span>
                </div>
              </div>

              <div class="social-cards">
                <div class="glass-card mini-card">
                  <h3>Calendrier éditorial</h3>
                  <p>Planification stratégique de vos contenus pour une présence régulière et impactante.</p>
                </div>
                <div class="glass-card mini-card">
                  <h3>Relation client</h3>
                  <p>Animation de votre communauté, échanges authentiques et fidélisation durable.</p>
                </div>
                <div class="glass-card mini-card">
                  <h3>Prospection & Croissance</h3>
                  <p>Formats viraux et campagnes ciblées pour attirer de nouveaux clients qualifiés.</p>
                </div>
              </div>
            </div>
          </article>

          <!-- 4. Intelligence Artificielle -->
          <article class="hub-slide" id="ia" data-index="3">
            <div class="split-layout">
              <div class="split-visual">
                <div class="holo-orb">
                  <div class="orb-ring ring-1"></div>
                  <div class="orb-ring ring-2"></div>
                  <div class="orb-ring ring-3"></div>
                  <div class="orb-core"><span>IA</span></div>
                </div>
              </div>
              <div class="split-content">
                <span class="section-tag">Innovation & Compétitivité</span>
                <h2 class="section-title">Maîtriser <span class="text-accent">l'Intelligence Artificielle</span> pour garder une longueur d'avance</h2>
                <p class="lead-text">
                  Aujourd'hui, utiliser et maîtriser les outils d'intelligence artificielle est fondamental pour rester à jour, agile et compétitif sur votre marché.
                </p>
                <p class="body-text">
                  Chez <strong>ydio</strong>, nous intégrons l'IA de manière stratégique dans chaque processus créatif et digital : accélération de la production visuelle, automatisation intelligente, personnalisation des contenus et optimisation des performances.
                </p>
                <div class="feature-pills">
                  <span class="pill">✦ Productivité décuplée</span>
                  <span class="pill">✦ Création augmentée</span>
                  <span class="pill">✦ Veille technologique continue</span>
                  <span class="pill">✦ Avantage compétitif</span>
                </div>
              </div>
            </div>
          </article>

          <!-- 5. Réalité Virtuelle (VR) -->
          <article class="hub-slide" id="vr" data-index="4">
            <div class="split-layout reverse">
              <div class="split-visual">
                <div class="vr-frame">
                  <div class="vr-grid-bg"></div>
                  <div class="vr-visor-glow">
                    <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3">
                      <path d="M2 10a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-4.5a1.5 1.5 0 0 1-1.2-.6l-1.5-2a1 1 0 0 0-1.6 0l-1.5 2a1.5 1.5 0 0 1-1.2.6H4a2 2 0 0 1-2-2v-5z"/>
                      <circle cx="8" cy="12" r="1.5"/>
                      <circle cx="16" cy="12" r="1.5"/>
                    </svg>
                  </div>
                  <span class="vr-label">IMMERSION 360°</span>
                </div>
              </div>
              <div class="split-content">
                <span class="section-tag">Expériences Immersives</span>
                <h2 class="section-title">Projets en <span class="text-accent">Réalité Virtuelle (VR)</span></h2>
                <p class="lead-text">
                  Faites entrer vos clients au cœur de votre univers grâce aux casques de réalité virtuelle.
                </p>
                <p class="body-text">
                  La VR ouvre une nouvelle dimension pour présenter vos espaces, vos produits ou vos concepts avant même qu'ils ne voient le jour. Une immersion totale qui marque durablement les esprits et renforce l'engagement.
                </p>
                <ul class="tech-list">
                  <li>Visites virtuelles interactives et réalistes</li>
                  <li>Présentation de projets 3D avec casques VR</li>
                  <li>Différenciation forte lors d'événements et rendez-vous clients</li>
                </ul>
              </div>
            </div>
          </article>

        </div>
      </div>
    </div>
  </section>

  <!-- Contact Section -->
  <section id="contact" class="section contact-section">
    <div class="container">
      <div class="contact-card reveal-up">
        <canvas id="contact-particles" class="contact-particles" aria-hidden="true"></canvas>

        <div class="contact-info">
          <span class="section-tag">Contact</span>
          <h2 class="section-title">Prêt à créer de <span class="text-accent">l'impact</span> ?</h2>
          <p class="body-text">
            Parlez-nous de votre projet, de vos objectifs ou de vos idées. <br>Nous vous répondrons rapidement pour donner vie à votre vision.
          </p>
          <div class="contact-direct"></div>
          <div class="brand-signature"></div>
        </div>

        <form id="contact-form" class="contact-form" action="https://formspree.io/f/xwlbrqkq" method="POST">
          <div class="form-group">
            <label for="name">Nom / Entreprise</label>
            <input type="text" id="name" name="name" placeholder="Votre nom" required />
          </div>
          <div class="form-group">
            <label for="email">Adresse e-mail</label>
            <input type="email" id="email" name="email" placeholder="vous@entreprise.com" required />
          </div>
          <div class="form-group">
            <label for="subject">Sujet</label>
            <input type="text" id="subject" name="subject" placeholder="Ex : Logo, Site web, Réseaux, IA, VR..." required />
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" name="message" rows="4" placeholder="Décrivez votre projet..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-full" id="submit-btn">
            <span>Envoyer le message</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>
          </button>
          <div id="form-status" class="form-status" aria-live="polite"></div>
        </form>
      </div>
    </div>
  </section>

  <!-- Footer -->
  <footer class="footer">
    <div class="container footer-content">
      <div class="footer-logo-wrap">
        <img src="ydio.png" alt="ydio" class="footer-logo" />
      </div>
      <p>&copy; <span id="year"></span> <strong>YDio</strong> Ygor Diogenes <em>- ideas in. impact out. -</em> &bull; Tous droits réservés.</p>
    </div>
  </footer>

  <script src="script.js"></script>
</body>
</html>
