'use strict';

document.addEventListener('DOMContentLoaded', () => {
  AOS.init({
    duration: 800,
    easing: 'ease-out-cubic',
    once: true,
    offset: 50
  });
});

/* ================================================================
   TRANSLATIONS
   All user-visible text, keyed by ID.
   Add/change keys here the page updates automatically.
   ================================================================ */
const TRANSLATIONS = {

  fr: {
    /* page */
    'page.title': "Thomas Ferriere · Technicien informatique",

    /* nav */
    'nav.about':    'À propos',
    'nav.skills':   'Compétences',
    'nav.projects': 'Projets',
    'nav.contact':  'Contact',

    /* hero */
    'hero.eyebrow':     "Technicien informatique · Support, systèmes d'information et web",
    'hero.sub':         "Je construis des outils concrets et j'aide les utilisateurs au quotidien : support, systèmes d'information et développement web.",
    'hero.cta.work':    'Voir mes projets',
    'hero.cta.contact': 'Me contacter',

    /* about */
    'about.label':   'À propos',
    'about.heading': 'Un peu plus sur moi',
    'about.p1':      "Je termine ma licence informatique à l'Université de La Réunion : mon dernier semestre est en cours de validation par le jury, attestation de réussite à venir. Je cherche un premier poste où mettre à profit mon sens du service, ma rigueur et mes compétences en systèmes d'information et en web.",
    'about.p2':      "Mon stage de 140 heures en classes de NSI au lycée Lislet Geoffroy m'a confirmé dans cette voie : observer, expliquer et aider chaque élève à progresser. Depuis août 2026, je donne aussi des cours particuliers de NSI pour Anacours, une heure par semaine auprès d'un élève de terminale. J'aime aussi construire des outils concrets qui résolvent de vrais problèmes : une API, une interface ou un script qui fait gagner du temps. En dehors du code, je m'intéresse à l'écosystème numérique, au cinéma et à la musique.",

    'about.fact.status.label':   'Statut',
    'about.fact.status.value':   "Licence Informatique en fin de validation",
    'about.fact.location.label': 'Localisation',
    'about.fact.location.value': "Saint-Denis, La Réunion",
    'about.fact.edu.label':      'Formation',
    'about.fact.edu.value':      "Université de La Réunion (licence informatique)",
    'about.fact.lang.label':     'Langues',
    'about.fact.lang.value':     'Français (natif) · Anglais (intermédiaire)',
    'about.fact.interest.label': 'Intérêts',
    'about.fact.interest.value': "Support utilisateurs · IA locale · Linux · Cinéma",

    /* skills */
    'skills.label':   'Compétences',
    'skills.heading': 'Ce avec quoi je travaille',
    'skills.g1':      'Langages',
    'skills.g2':      'Outils & Environnements',
    'skills.g3':      'Systèmes & Réseaux',

    /* certifications */
    'certs.heading':   'Certifications',
    'cert.1.name':     'SecNumacadémie ANSSI',
    'cert.1.detail':   'MOOC cybersécurité · 100 % aux 4 modules',
    'cert.1.date':     'Mars 2024',
    'cert.2.name': "Pix · Avancé 1",
    'cert.2.detail': "Certification Pix : données, environnements numériques, accompagnement",
    'cert.2.date': "Décembre 2025",
    'cert.3.name': "Cisco Networking Academy",
    'cert.3.detail': "Formation : notions de base sur les réseaux",
    'cert.3.date': "Mars 2026",
    'cert.4.name': "Anthropic · Claude Academy",
    'cert.4.detail': "Badges de complétion vérifiables : AI Fluency et Claude 101",
    'cert.4.date': "Décembre 2026",
    'cert.5.name': "Microsoft Learn · Power BI",
    'cert.5.detail': "Parcours de préparation à la certification PL-300 terminé : 5 parcours, 22 modules",
    'cert.5.date': "Décembre 2026",

    /* projects */
    'projects.label':   'Projets',
    'projects.heading': "Ce que j'ai construit",

    'proj.type.personal':    'Projet personnel',
    'proj.type.uni':         'Projet universitaire',
    'proj.type.entrepreneur':'Projet entrepreneurial',
    'proj.type.data':        'Projet IA & Data',

    'proj.1.title': "Homelab & tableau de bord de supervision",
    'proj.1.desc':  "Serveur maison sous Debian : services Docker (Jellyfin, Radarr, Home Assistant), supervision Uptime Kuma, tableau de bord FastAPI affichant processeur, mémoire, disque et disponibilité en temps réel, accès distant sécurisé via Tailscale. Projet personnel, développement assisté par IA.",

    'proj.2.title': 'Applications Android',
    'proj.2.desc':  "Conception et développement d'applications mobiles en Java avec Android Studio. Interfaces XML et intégration d'API REST.",

    'proj.3.title': 'Analyse de données',
    'proj.3.desc':  "Traitements statistiques et visualisations sous R. Méthodes exploratoires : ACP, clustering, régression pour interpréter les résultats.",

    'proj.4.title': 'Gestion de ventes',
    'proj.4.desc':  "Automatisation de la gestion via Excel : tableaux croisés dynamiques, formules avancées, reporting automatisé pour le suivi des commandes et recettes.",

    'proj.oracle.title': "WorldCup AI Predictor",
    'proj.oracle.desc':  "Projet personnel : pipeline de données pour la Coupe du monde 2026. Ingestion automatisée ESPN et flux RSS de la presse sportive, indice de risque calculé dans PostgreSQL, pronostics générés par un modèle local (Ollama) avec niveau de confiance et explication, tableau de bord FastAPI. Développement assisté par IA, architecture et intégration personnelles.",

    'proj.type.subtext': "Projet personnel · IA locale",
    'proj.subtext.title': 'Subtext AI',
    'proj.subtext.desc': "Projet personnel : analyse de dialogues de sous-titres (.srt) par un modèle de langage 100 % local (Ollama), profil psychologique structuré en JSON (tension, émotion dominante, dynamiques de pouvoir). Backend FastAPI asynchrone, cache SQLite, Docker et tests automatisés. Développement assisté par IA, architecture et intégration personnelles.",
    'proj.type.stage': "Expérience · Stage",
    'proj.stage.title': "Stage NSI · Lycée Lislet Geoffroy",
    'proj.stage.desc': "Stage de 140 heures en classes de Numérique et Sciences Informatiques à Sainte-Clotilde : observation des cours et aide individualisée aux élèves, en appui de l'enseignant. Une expérience qui a renforcé mon goût du support et de la pédagogie, que je prolonge depuis août 2026 par des cours particuliers de NSI pour Anacours (1 h/semaine, élève de terminale).",
    'proj.music.title': "MusicRanker",
    'proj.music.desc': "Projet personnel : application Swift de classement et de découverte musicale, pour organiser et noter ses morceaux favoris.",

    'card.github.label': 'Voir sur GitHub ↗',

    /* contact */
    'contact.label':          'Contact',
    'contact.heading':        'Travaillons ensemble',
    'contact.sub':            "Vous recrutez pour un poste en support, systèmes d'information ou développement web ? Je suis disponible pour un premier poste et je réponds rapidement.",
    'contact.email.label':    'Email',
    'contact.email.action':   "M'écrire ↗",
    'contact.github.label':   'GitHub',
    'contact.github.action':  'Voir le code ↗',
    'contact.linkedin.label': 'LinkedIn',
    'contact.linkedin.action':'Mon profil ↗',
    'contact.location.label': 'Localisation',
    'contact.location.value': "Saint-Denis, La Réunion (UTC+4)",
    'contact.location.status': "Disponible pour un premier poste",

    /* form */
    'form.name':       'Nom',
    'form.name.ph':    'Votre nom',
    'form.email':      'Email',
    'form.email.ph':   'votre@email.com',
    'form.message':    'Message',
    'form.message.ph': 'Votre message...',
    'form.submit':     'Envoyer',
    'form.sent':       'Envoyé !',

    /* form errors */
    'err.name':          'Le nom est requis.',
    'err.email.empty':   "L'email est requis.",
    'err.email.invalid': 'Adresse email invalide.',
    'err.msg.empty':     'Le message est requis.',
    'err.msg.short':     'Le message doit contenir au moins 10 caractères.',

    /* lab */
    'nav.lab':              'Lab & DevOps',
    'lab.label':            'Infrastructure & DevOps',
    'lab.heading':          'Mon Homelab & DevOps',
    'lab.terminal.welcome': 'Bienvenue sur la console Homelab. Cliquez sur les boutons ci-dessus pour lancer des commandes ou saisissez "help".',
    'lab.info.sub':         'Infrastructure & Auto-hébergement',
    'lab.info.p1':          "J'auto-héberge mes outils de développement et de divertissement sur un serveur dédié sous Debian. Cet environnement de laboratoire me permet de mettre en pratique Docker, l'administration système Linux et la sécurité réseau.",
    'lab.info.p2':          "L'accès à distance est sécurisé via Tailscale (VPN maillé privé) et les services sont supervisés en continu pour suivre leur disponibilité.",
    'lab.feat.docker':      "Conteneurisation des services avec Docker Compose.",
    'lab.feat.vpn':         'Réseau maillé sécurisé pour un accès distant sans ouvrir de ports sur ma box.',
    'lab.feat.monitor':     'Suivi des ressources système et alertes de disponibilité.',
    'hero.status.live':     "En ligne depuis Saint-Denis · ",
    'theme.light': 'Mode Clair',
    'theme.dark': 'Mode Sombre',

    /* architecture */
    'arch.label': 'Expertise Technique',
    'arch.heading': 'Architecture & Méthodologie',
    'arch.card1.title': 'Architecture Logicielle',
    'arch.card1.desc': "Conception d'un backend asynchrone sous FastAPI. Optimisation des temps d'inférence via un système de cache MD5 sur SQLite.",
    'arch.card2.title': 'DevOps & CI/CD',
    'arch.card2.desc': "Pipeline d'automatisation avec GitHub Actions : tests automatisés et build d'images Docker sur mes projets personnels.",
    'arch.card3.title': 'Qualité & Méthode',
    'arch.card3.desc': "Code documenté et lisible, versioning Git rigoureux, supervision de mes services auto-hébergés.",

  },

  en: {
    /* page */
    'page.title': "Thomas Ferriere · IT Technician",

    /* nav */
    'nav.about':    'About',
    'nav.skills':   'Skills',
    'nav.projects': 'Projects',
    'nav.contact':  'Contact',

    /* hero */
    'hero.eyebrow':     "IT Technician · Support, information systems and web",
    'hero.sub':         "I build practical tools and support users day to day: user support, information systems and web development.",
    'hero.cta.work':    'View my work',
    'hero.cta.contact': 'Get in touch',

    /* about */
    'about.label':   'About',
    'about.heading': 'A bit more about me',
    'about.p1':      "I am completing my BSc in Computer Science at the University of La Réunion: my final semester is awaiting jury validation, with the graduation certificate to follow. I am looking for a first position where I can put my service mindset, rigour, and skills in information systems and web development to work.",
    'about.p2':      "My 140-hour internship in NSI (Computer Science) classes at Lislet Geoffroy High School confirmed this path for me: observing, explaining, and helping each student progress. Since August 2026, I have also been giving private NSI lessons for Anacours, one hour a week with a final-year high school student. I also enjoy building concrete tools that solve real problems: an API, an interface, or a script that saves time. Outside of code, I follow the tech ecosystem, enjoy cinema and music.",

    'about.fact.status.label':   'Status',
    'about.fact.status.value':   "BSc Computer Science, final validation pending",
    'about.fact.location.label': 'Location',
    'about.fact.location.value': "Saint-Denis, La Réunion",
    'about.fact.edu.label':      'Education',
    'about.fact.edu.value':      "University of La Réunion (BSc Computer Science)",
    'about.fact.lang.label':     'Languages',
    'about.fact.lang.value':     'French (native) · English (intermediate)',
    'about.fact.interest.label': 'Interests',
    'about.fact.interest.value': "User support · Local AI · Linux · Cinema",

    /* skills */
    'skills.label':   'Skills',
    'skills.heading': 'What I work with',
    'skills.g1':      'Languages',
    'skills.g2':      'Tools & Environments',
    'skills.g3':      'Systems & Networks',

    /* certifications */
    'certs.heading':   'Certifications',
    'cert.1.name':     'SecNumacadémie ANSSI',
    'cert.1.detail':   'Cybersecurity MOOC · 100% on all 4 modules',
    'cert.1.date':     'March 2024',
    'cert.2.name': "Pix · Advanced 1",
    'cert.2.detail': "Pix certification: data, digital environments, user support",
    'cert.2.date': "December 2025",
    'cert.3.name': "Cisco Networking Academy",
    'cert.3.detail': "Training: networking basics",
    'cert.3.date': "March 2026",
    'cert.4.name': "Anthropic · Claude Academy",
    'cert.4.detail': "Verifiable completion badges: AI Fluency and Claude 101",
    'cert.4.date': "December 2026",
    'cert.5.name': "Microsoft Learn · Power BI",
    'cert.5.detail': "PL-300 certification learning path completed: 5 paths, 22 modules",
    'cert.5.date': "December 2026",

    /* projects */
    'projects.label':   'Projects',
    'projects.heading': "Things I've built",

    'proj.type.personal':    'Personal project',
    'proj.type.uni':         'University project',
    'proj.type.entrepreneur':'Entrepreneurial project',
    'proj.type.data':        'AI & Data Project',

    'proj.1.title': "Homelab & supervision dashboard",
    'proj.1.desc':  "Home server running Debian: Docker services (Jellyfin, Radarr, Home Assistant), Uptime Kuma monitoring, a FastAPI dashboard showing CPU, memory, disk and uptime in real time, and secure remote access via Tailscale. Personal project, AI-assisted development.",

    'proj.2.title': 'Android Applications',
    'proj.2.desc':  "Design and development of mobile applications in Java with Android Studio. XML interfaces and REST API integration.",

    'proj.3.title': 'Data Analysis',
    'proj.3.desc':  "Statistical processing and data visualisation in R. Exploratory methods (PCA, clustering, regression) to interpret results.",

    'proj.4.title': 'Sales Management',
    'proj.4.desc':  "Automated sales management with Excel: pivot tables, advanced formulas, and automated reporting for order and revenue tracking.",

    'proj.oracle.title': "WorldCup AI Predictor",
    'proj.oracle.desc':  "Personal project: data pipeline for the 2026 World Cup. Automated ESPN and sports-press RSS ingestion, risk index computed in PostgreSQL, predictions generated by a local model (Ollama) with a confidence level and explanation, FastAPI dashboard. AI-assisted development, personal architecture and integration.",

    'proj.type.subtext': "Personal project · Local AI",
    'proj.subtext.title': 'Subtext AI',
    'proj.subtext.desc': "Personal project: subtitle dialogue (.srt) analysis by a fully local language model (Ollama), producing a structured JSON psychological profile (tension, dominant emotion, power dynamics). Asynchronous FastAPI backend, SQLite caching, Docker and automated tests. AI-assisted development, personal architecture and integration.",
    'proj.type.stage': "Experience · Internship",
    'proj.stage.title': "NSI Internship · Lislet Geoffroy High School",
    'proj.stage.desc': "140-hour internship in Computer Science (NSI) classes in Sainte-Clotilde: classroom observation and one-to-one help for students, supporting the teacher. An experience that strengthened my taste for user support and teaching, which I have continued since August 2026 with private NSI lessons for Anacours (1 hour/week, final-year student).",
    'proj.music.title': "MusicRanker",
    'proj.music.desc': "Personal project: Swift app for ranking and discovering music, to organise and rate favourite tracks.",

    'card.github.label': 'View on GitHub ↗',

    /* contact */
    'contact.label':          'Contact',
    'contact.heading':        "Let's work together",
    'contact.sub':            "Hiring for a role in user support, information systems or web development? I am available for a first position and reply quickly.",
    'contact.email.label':    'Email',
    'contact.email.action':   'Write me ↗',
    'contact.github.label':   'GitHub',
    'contact.github.action':  'View code ↗',
    'contact.linkedin.label': 'LinkedIn',
    'contact.linkedin.action':'My profile ↗',
    'contact.location.label': 'Location',
    'contact.location.value': "Saint-Denis, La Réunion (UTC+4)",
    'contact.location.status': "Available for a first position",

    /* form */
    'form.name':       'Name',
    'form.name.ph':    'Your name',
    'form.email':      'Email',
    'form.email.ph':   'your@email.com',
    'form.message':    'Message',
    'form.message.ph': 'Your message...',
    'form.submit':     'Send',
    'form.sent':       'Sent!',

    /* form errors */
    'err.name':          'Name is required.',
    'err.email.empty':   'Email is required.',
    'err.email.invalid': 'Invalid email address.',
    'err.msg.empty':     'Message is required.',
    'err.msg.short':     'Message must be at least 10 characters.',

    /* lab */
    'nav.lab':              'Lab & DevOps',
    'lab.label':            'Infrastructure & DevOps',
    'lab.heading':          'My Homelab & DevOps',
    'lab.terminal.welcome': 'Welcome to the Homelab console. Click the buttons above to run commands or type "help".',
    'lab.info.sub':         'Infrastructure & Self-Hosting',
    'lab.info.p1':          'I self-host my development and media tools on a dedicated Debian home server. This laboratory environment allows me to put Docker, Linux system administration, and network security into practice.',
    'lab.info.p2':          "Remote access is secured via Tailscale (private mesh VPN), and services are monitored continuously to track their availability.",
    'lab.feat.docker':      "Service containerisation with Docker Compose.",
    'lab.feat.vpn':         'Secured mesh network for remote access without exposing public ports.',
    'lab.feat.monitor':     'System resource monitoring and uptime alerts.',
    'hero.status.live':     "Online from Saint-Denis · ",
    'theme.light': 'Light Mode',
    'theme.dark': 'Dark Mode',

    /* architecture */
    'arch.label': 'Technical Expertise',
    'arch.heading': 'Architecture & Methodology',
    'arch.card1.title': 'Software Architecture',
    'arch.card1.desc': 'Designing an asynchronous backend using FastAPI. Inferences optimized via an MD5 caching system on SQLite.',
    'arch.card2.title': 'DevOps & CI/CD',
    'arch.card2.desc': "Automation pipeline with GitHub Actions: automated tests and Docker image builds on my personal projects.",
    'arch.card3.title': 'Quality & Methodology',
    'arch.card3.desc': "Documented, readable code, careful Git versioning, and monitoring of my self-hosted services.",

  },
};

/* ================================================================
   LANGUAGE ENGINE
   ================================================================ */
let lang = localStorage.getItem('portfolio-lang') || 'fr';

function applyLang(next) {
  lang = next;
  document.documentElement.lang         = lang;
  document.documentElement.dataset.lang = lang;

  /* page title */
  document.title = TRANSLATIONS[lang]['page.title'];

  /* all [data-i18n] text nodes */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const val = TRANSLATIONS[lang][el.dataset.i18n];
    if (val !== undefined) el.textContent = val;
  });

  /* all [data-i18n-ph] placeholder attributes */
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    const val = TRANSLATIONS[lang][el.dataset.i18nPh];
    if (val !== undefined) el.placeholder = val;
  });

  /* lang button active state */
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  localStorage.setItem('portfolio-lang', lang);
}

/* wire up language buttons */
document.querySelectorAll('.lang-btn').forEach(btn => {
  btn.addEventListener('click', () => applyLang(btn.dataset.lang));
});

/* apply on load */
applyLang(lang);

/* ================================================================
   THEME ENGINE
   ================================================================ */
const themeBtn = document.getElementById('theme-toggle');
let currentTheme = localStorage.getItem('portfolio-theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('portfolio-theme', theme);
}

applyTheme(currentTheme);

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    applyTheme(currentTheme);
  });
}

/* ================================================================
   HEADER border on scroll
   ================================================================ */
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

/* ================================================================
   ACTIVE NAV LINK
   ================================================================ */
const navLinks = document.querySelectorAll('.nav__link');
const sections = document.querySelectorAll('main section[id]');

const navObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => navObserver.observe(s));

/* ================================================================
   MOBILE MENU
   ================================================================ */
const nav     = document.getElementById('nav');
const menuBtn = document.getElementById('menu-btn');

menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
});

nav.querySelectorAll('.nav__link').forEach(a => {
  a.addEventListener('click', () => {
    nav.classList.remove('open');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  });
});

/* ================================================================
   SCROLL REVEAL
   ================================================================ */
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll(
  '.card, .skill-group, .fact, .cert-item, .about__text, .about__facts, .contact__info, .form, .terminal-container, .lab__info'
).forEach(el => revealObserver.observe(el));



/* ================================================================
   FOOTER YEAR
   ================================================================ */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ================================================================
   INTERACTIVE TERMINAL
   ================================================================ */
const termInput = document.getElementById('term-input');
const termBody = document.getElementById('term-body');

const welcomeTextFr = "[OK] Initialisation de l'environnement Darwin/macOS...\\n[OK] Lancement des daemons FastAPI & Docker...\\n[OK] Connexion établie.\\nSaisissez 'help' pour démarrer.";
const welcomeTextEn = "[OK] Initializing Darwin/macOS environment...\\n[OK] Starting FastAPI & Docker daemons...\\n[OK] Connection established.\\nType 'help' to start.";

const typedTextElement = document.querySelector('.typed-text');
const welcomeMsgElement = document.querySelector('.term-welcome-msg');

// Nettoyage initial
if (typedTextElement && welcomeMsgElement) {
    const terminal = document.querySelector('.terminal-container');
    typedTextElement.textContent = '';
    welcomeMsgElement.innerHTML = '<span class="cursor-blink"></span>';
    
    let i = 0;
    const textToType = lang === 'fr' ? welcomeTextFr : welcomeTextEn;
    const speed = 35; // Vitesse de frappe en ms
    
    function typeWriter() {
        if (i < textToType.length) {
            if (textToType.charAt(i) === '\\n') {
                welcomeMsgElement.innerHTML = welcomeMsgElement.innerHTML.replace('<span class="cursor-blink"></span>', '<br><span class="cursor-blink"></span>');
            } else {
                const span = document.createElement('span');
                span.textContent = textToType.charAt(i);
                welcomeMsgElement.insertBefore(span, welcomeMsgElement.querySelector('.cursor-blink'));
            }
            i++;
            setTimeout(typeWriter, speed);
        } else {
            welcomeMsgElement.querySelector('.cursor-blink').remove();
        }
    }
    
    // Lancer l'animation quand on scrolle sur le terminal
    const termObserver = new IntersectionObserver(entries => {
        if(entries[0].isIntersecting) {
            setTimeout(typeWriter, 500);
            termObserver.disconnect();
        }
    });
    termObserver.observe(terminal);
}

const SYSINFO_FR = `
<b>Système :</b> Debian GNU/Linux 12 (bookworm)
<b>Kernel :</b> Linux 6.1.0-21-amd64 x86_64
<b>Machine :</b> Homelab Server (Intel i5-8400 @ 2.80GHz, 32GB RAM)
<b>Uptime :</b> Up 42 jours, 12 heures, 4 minutes
<b>Ressources :</b> 
  ├─ CPU : [██░░░░░░░░] 22.4% (6 Cores)
  ├─ RAM : [██████░░░░] 18.2 GB / 32 GB (56.8%)
  └─ Disk : [████░░░░░░] 412 GB / 1 TB (41.2%)
`;

const SYSINFO_EN = `
<b>OS:</b> Debian GNU/Linux 12 (bookworm)
<b>Kernel:</b> Linux 6.1.0-21-amd64 x86_64
<b>Host:</b> Homelab Server (Intel i5-8400 @ 2.80GHz, 32GB RAM)
<b>Uptime:</b> Up 42 days, 12 hours, 4 minutes
<b>Resources:</b> 
  ├─ CPU: [██░░░░░░░░] 22.4% (6 Cores)
  ├─ RAM: [██████░░░░] 18.2 GB / 32 GB (56.8%)
  └─ Disk: [████░░░░░░] 412 GB / 1 TB (41.2%)
`;

const DOCKER_FR = `
<b>CONTAINER ID   IMAGE                 STATUS         PORTS</b>
3a19fc2c4b8e   jellyfin/jellyfin     Up 5 days      127.0.0.1:8096->8096/tcp
d7a46e12bb03   pihole/pihole         Up 42 days     53/udp, 53/tcp, 80/tcp
8f828a2a88e9   louislam/uptime-kuma  Up 12 days     127.0.0.1:3001->3001/tcp
9c8a77b10291   portainer/portainer   Up 42 days     127.0.0.1:9443->9443/tcp
0e118ba8e34f   homelab-supervision   Up 12 days     127.0.0.1:8000->8000/tcp (FastAPI)
`;

const DOCKER_EN = `
<b>CONTAINER ID   IMAGE                 STATUS         PORTS</b>
3a19fc2c4b8e   jellyfin/jellyfin     Up 5 days      127.0.0.1:8096->8096/tcp
d7a46e12bb03   pihole/pihole         Up 42 days     53/udp, 53/tcp, 80/tcp
8f828a2a88e9   louislam/uptime-kuma  Up 12 days     127.0.0.1:3001->3001/tcp
9c8a77b10291   portainer/portainer   Up 42 days     127.0.0.1:9443->9443/tcp
0e118ba8e34f   homelab-supervision   Up 12 days     127.0.0.1:8000->8000/tcp (FastAPI)
`;

const NETWORK_FR = `
<b>Réseau VPN Mesh (Tailscale) :</b>
  ├─ Adresse IP locale VPN : 100.82.14.92 (Interface: tailscale0)
  ├─ Peer local : macbook-pro (Autorisé)
  └─ Chiffrement : WireGuard Noise Protocol
<b>Firewall (UFW) :</b>
  ├─ Entrant par défaut : REJECT
  ├─ Sortant par défaut : ALLOW
  └─ Règles actives :
       ├─ SSH (port 22) : Limité à tailscale0
       └─ Jellyfin/Radarr : Limité au localhost (Reverse Proxy par Nginx)
`;

const NETWORK_EN = `
<b>Mesh VPN Network (Tailscale):</b>
  ├─ Local VPN IP: 100.82.14.92 (Interface: tailscale0)
  ├─ Local Peer: macbook-pro (Authorized)
  └─ Encryption: WireGuard Noise Protocol
<b>Firewall (UFW):</b>
  ├─ Default Inbound: REJECT
  ├─ Default Outbound: ALLOW
  └─ Active Rules:
       ├─ SSH (port 22): Limited to tailscale0
       └─ Jellyfin/Radarr: Limited to localhost (Proxied via Nginx)
`;

const HELP_FR = `
Commandes disponibles :
  <b>sysinfo</b> : Afficher les spécifications système et les ressources.
  <b>docker</b>  : Lister les conteneurs Docker actifs.
  <b>network</b> : Afficher l'état du VPN Tailscale et du Pare-feu.
  <b>clear</b>   : Effacer l'écran du terminal.
`;

const HELP_EN = `
Available commands:
  <b>sysinfo</b> : Display system specifications and resources.
  <b>docker</b>  : List active Docker containers.
  <b>network</b> : Show Tailscale VPN and Firewall status.
  <b>clear</b>   : Clear the terminal screen.
`;

const DEPLOY_FR = `
<b>[CI/CD] Déploiement de Subtext AI...</b>
[✓] Checkout de la branche main
[✓] Build de l'image Docker (subtext-ai:latest)
[✓] Vérification du cache MD5 et Linting : PASS
[✓] Lancement du conteneur FastAPI sur le port 8000
[✓] Connexion à host.docker.internal:11434 (Ollama)
<b>Statut :</b> Application en ligne et prête pour l'analyse NLP.
`;

const DEPLOY_EN = `
<b>[CI/CD] Deploying Subtext AI...</b>
[✓] Checkout main branch
[✓] Build Docker image (subtext-ai:latest)
[✓] MD5 Cache verification & Linting: PASS
[✓] Starting FastAPI container on port 8000
[✓] Connecting to host.docker.internal:11434 (Ollama)
<b>Status:</b> Application online and ready for NLP analysis.
`;

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function scrollTerminal() {
  if (termBody) termBody.scrollTop = termBody.scrollHeight;
}

function termExecute(command) {
  if (!termBody) return;
  const cmd = command.toLowerCase().trim();
  
  // Create output block
  const outputBlock = document.createElement('div');
  outputBlock.className = 'terminal-output-block';
  
  // Add command line
  const cmdLine = document.createElement('div');
  cmdLine.className = 'terminal-output-line';
  cmdLine.innerHTML = `<span class="terminal-prompt">thomas@homelab:~ $</span> <span class="typed-text">${escapeHtml(command)}</span>`;
  outputBlock.appendChild(cmdLine);
  
  const content = document.createElement('p');
  content.className = 'terminal-output-text';
  
  if (cmd === 'sysinfo') {
    content.innerHTML = lang === 'fr' ? SYSINFO_FR : SYSINFO_EN;
  } else if (cmd === 'docker' || cmd === 'docker ps') {
    content.innerHTML = lang === 'fr' ? DOCKER_FR : DOCKER_EN;
  } else if (cmd === 'network') {
    content.innerHTML = lang === 'fr' ? NETWORK_FR : NETWORK_EN;
  } else if (cmd === 'deploy') {
    content.innerHTML = lang === 'fr' ? DEPLOY_FR : DEPLOY_EN;
  } else if (cmd === 'clear') {
    const outputs = termBody.querySelectorAll('.terminal-output-block');
    outputs.forEach(o => o.remove());
    const welcome = termBody.querySelector('.terminal-output');
    if (welcome) welcome.style.display = 'none';
    return;
  } else if (cmd === 'help') {
    content.innerHTML = lang === 'fr' ? HELP_FR : HELP_EN;
  } else if (cmd === '') {
    outputBlock.appendChild(content);
    termBody.insertBefore(outputBlock, document.getElementById('term-input-line'));
    scrollTerminal();
    return;
  } else {
    content.innerHTML = lang === 'fr' 
      ? `Commande inconnue: <b>${escapeHtml(cmd)}</b>. Saisissez <b>help</b> pour la liste des commandes.`
      : `Command not found: <b>${escapeHtml(cmd)}</b>. Type <b>help</b> for a list of commands.`;
  }
  
  outputBlock.appendChild(content);
  termBody.insertBefore(outputBlock, document.getElementById('term-input-line'));
  scrollTerminal();
}

document.querySelectorAll('.term-tool-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const cmd = btn.dataset.cmd;
    termExecute(cmd);
  });
});

termInput?.addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    const val = termInput.value;
    termExecute(val);
    termInput.value = '';
  }
});

termBody?.addEventListener('click', () => {
  termInput?.focus();
});

const terminal = document.querySelector('.terminal-container');
const headerTerm = document.querySelector('.terminal-header');
let isDragging = false;
let currentX;
let currentY;
let initialX;
let initialY;
let xOffset = 0;
let yOffset = 0;

if (headerTerm && terminal) {
  headerTerm.addEventListener('mousedown', dragStart);
  document.addEventListener('mousemove', drag);
  document.addEventListener('mouseup', dragEnd);

  // Mobile touch event support
  headerTerm.addEventListener('touchstart', e => dragStart(e.touches[0]));
  document.addEventListener('touchmove', e => drag(e.touches[0]), { passive: false });
  document.addEventListener('touchend', dragEnd);
}

function dragStart(e) {
  initialX = e.clientX - xOffset;
  initialY = e.clientY - yOffset;
  if (e.target === headerTerm || e.target.parentNode === headerTerm) {
    isDragging = true;
  }
}

function drag(e) {
  if (isDragging) {
    e.preventDefault();
    currentX = e.clientX - initialX;
    currentY = e.clientY - initialY;
    xOffset = currentX;
    yOffset = currentY;
    terminal.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
  }
}

function dragEnd(e) {
  initialX = currentX;
  initialY = currentY;
  isDragging = false;
}

/* ================================================================
   LIVE STATUS CLOCK
   ================================================================ */
const clockFormatters = {
  fr: new Intl.DateTimeFormat('fr-FR', { timeZone: 'Indian/Reunion', hour: '2-digit', minute: '2-digit', second: '2-digit' }),
  en: new Intl.DateTimeFormat('en-GB', { timeZone: 'Indian/Reunion', hour: '2-digit', minute: '2-digit', second: '2-digit' })
};

function updateClock() {
  const timeEl = document.getElementById('local-time');
  if (!timeEl) return;
  const now = new Date();
  const formatter = clockFormatters[lang] || clockFormatters.fr;
  timeEl.textContent = formatter.format(now) + (lang === 'fr' ? ' (REU)' : ' (REU)');
}
setInterval(updateClock, 1000);
updateClock();

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const heroTitle = document.querySelector('.hero__inner');
  if (heroTitle) {
    heroTitle.style.transform = `translateY(${scrolled * 0.3}px)`;
    heroTitle.style.opacity = 1 - (scrolled / 500);
  }
});

document.querySelectorAll('.card, .bento-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--x', `${x}px`);
    card.style.setProperty('--y', `${y}px`);
  });
});
