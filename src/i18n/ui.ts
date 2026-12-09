export type Lang = 'de' | 'en';

export const EMAIL = 'benni.mehlbm@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/benjamin-mehl-089a2b227/';
export const GITHUB = 'https://github.com/BenniBM';

/** Icons for the experience list: a logo file in public/logos, or a letter when there is none yet. */
const LOGOS = {
  porsche: '/logos/porsche-wappen.png',
  bmw: '/logos/bmw-roundel.svg',
  reitbuch: '/logos/reitbuch.png',
  hdm: '/logos/hdm.png',
};

/** A module, optionally linked to a project page (slug) and marked as running this semester. */
export type Module = string | { name: string; project?: string; ongoing?: boolean };
export type ModuleGroup = { group: string; modules: Module[] };

// Official module titles as listed in SELMA. Grades are deliberately left out.
const MASTER_MODULES = (de: boolean): ModuleGroup[] => [
  {
    group: de ? 'Produkt- & Projektmanagement' : 'Product & project management',
    modules: [
      'IT Project Management for Software and Services',
      'Management of IT Projects',
      'Agile Project Management',
      'Teamwork and Team Leadership in Projects',
    ],
  },
  {
    group: de ? 'KI & Machine Learning' : 'AI & machine learning',
    modules: [
      { name: 'AI-Driven Software Development', project: 'agile-ai', ongoing: true },
      { name: 'Machine Learning', ongoing: true },
      'Object Recognition in Image and Video Data',
    ],
  },
  {
    group: de ? 'Weitere' : 'Other',
    modules: [{ name: 'Mobile Applications', project: 'lumi', ongoing: true }, 'Quantum Computing'],
  },
];

const BACHELOR_MODULES = (de: boolean): ModuleGroup[] => [
  {
    group: de ? 'Softwareentwicklung' : 'Software development',
    modules: [
      'Software Development 1–3',
      'Advanced Programming in C++',
      'Design Patterns',
      'Algorithms and Data Structures',
      'Software Project',
    ],
  },
  {
    group: 'Web & Mobile',
    modules: [
      'Web Development Frontend',
      'Web Development Backend',
      'Special Topics in Web Application Development',
      'Mobile Web Applications',
    ],
  },
  {
    group: de ? 'Cloud & Infrastruktur' : 'Cloud & infrastructure',
    modules: [
      'Software Development for Cloud Computing',
      'Software Defined Infrastructure',
      'Distributed Systems',
      'Cloud Services and Internet of Things',
    ],
  },
  {
    group: de ? 'KI & Interaktion' : 'AI & interaction',
    modules: ['Artificial Intelligence', 'User Interface Design', 'Computer Graphics'],
  },
];

export const routes = {
  de: {
    home: '/',
    project: (slug: string) => `/projekte/${slug}`,
    imprint: '/impressum',
    privacy: '/datenschutz',
    cv: '/cv/CV-Benjamin-Mehl-DE.pdf',
    ids: { projects: 'projekte', experience: 'erfahrung', contact: 'kontakt' },
  },
  en: {
    home: '/en',
    project: (slug: string) => `/en/projects/${slug}`,
    imprint: '/en/imprint',
    privacy: '/en/privacy',
    cv: '/cv/CV-Benjamin-Mehl-EN.pdf',
    ids: { projects: 'projects', experience: 'experience', contact: 'contact' },
  },
} as const;

export const ui = {
  de: {
    meta: {
      title: 'Benjamin Mehl · Software-Produkte, Produktverantwortung und KI',
      description:
        'Benjamin Mehl, Master Computer Science and Media (HdM Stuttgart). Entwickler mit Produktverantwortung bei Reitbuch.com, Praxis bei Porsche und BMW. Werkstudent ab April 2027 in Stuttgart.',
    },
    skip: 'Zum Inhalt springen',
    nav: { projects: 'Projekte', experience: 'Erfahrung', contact: 'Kontakt', menu: 'Menü' },
    theme: 'Farbmodus wechseln',
    langSwitch: { label: 'English version', short: 'EN' },
    hero: {
      label: 'Werkstudent ab April 2027 · Stuttgart',
      lead: 'Seit 2021 entwickle ich Software-Produkte vom Nutzerproblem bis zum Rollout.',
      sub: 'Master Computer Science and Media an der HdM Stuttgart. Bei Reitbuch.com verantworte ich Technik und Produkt für über 800 Reitbetriebe, davor Praxis bei Porsche und BMW.',
      cv: 'Lebenslauf',
      contact: 'E-Mail schreiben',
      photoAlt: 'Porträt von Benjamin Mehl',
    },
    projects: {
      title: 'Projekte',
      more: 'Weitere Projekte',
      showAll: (n: number) => `Alle Projekte anzeigen (+${n})`,
      showLess: 'Weniger anzeigen',
      cta: 'Zum Projekt',
    },
    experience: {
      title: 'Erfahrung',
      items: [
        {
          when: '2021 – heute',
          org: 'Reitbuch.com',
          role: 'Hauptverantwortlicher Entwickler und Produktentwickler',
          detail: 'Technik und Produkt der Buchungsplattform für über 800 Reitbetriebe und mehr als 100.000 Nutzer.',
          logo: LOGOS.reitbuch,
        },
        {
          when: '2024',
          org: 'BMW Group',
          role: 'Praktikum Software-Tooling',
          detail:
            'Eigenständig eine Anwendung entwickelt, die Fahrzeugdaten digitalisiert; Mitarbeit an einem internen Tool für die Fahrzeugerprobung.',
          logo: LOGOS.bmw,
        },
        {
          when: '2023 – 2024',
          org: 'Porsche AG',
          role: 'Praktikum und Werkstudent, agile Softwareentwicklung',
          detail:
            'Mitarbeit am Porsche Private Network (PPN); User Stories, KPIs und internationaler Rollout einer Zwei-Faktor-Authentifizierung im SAFe-Umfeld.',
          logo: LOGOS.porsche,
        },
        {
          when: '2022 – 2023',
          org: 'Myta Media',
          role: 'Mitgründer einer Digitalagentur',
        },
      ],
      eduTitle: 'Studium',
      education: [
        {
          when: '2026 – vsl. 2028',
          org: 'HdM Stuttgart',
          role: 'M.Sc. Computer Science and Media',
          detail: 'Schwerpunkte: Machine Learning und Produktmanagement mit KI.',
          logo: LOGOS.hdm,
          modules: MASTER_MODULES(true),
        },
        {
          when: '2021 – 2025',
          org: 'HdM Stuttgart',
          role: 'B.Sc. Medieninformatik, Note 1,5',
          thesis: { label: 'Bachelorarbeit: AppDecide', project: 'appdecide' },
          logo: LOGOS.hdm,
          modules: BACHELOR_MODULES(true),
        },
      ],
      modules: 'Module ansehen',
      ongoing: 'laufend',
      cv: 'Alle Details im Lebenslauf',
    },
    contact: {
      title: 'Kontakt',
      availability: 'Ab April 2027 als Werkstudent verfügbar, 15 h/Woche, im Raum Stuttgart.',
      cv: 'Lebenslauf',
    },
    footer: { imprint: 'Impressum', privacy: 'Datenschutz' },
    project: {
      problem: 'Problem',
      myRole: 'Meine Rolle',
      result: 'Ergebnis',
      year: 'Jahr',
      role: 'Rolle',
      team: 'Team',
      stack: 'Stack',
      links: 'Links',
      next: 'Nächstes Projekt',
      back: 'Alle Projekte',
      steps: 'So funktioniert es',
      question: 'Forschungsfrage',
      method: 'Vorgehen',
      findings: 'Ausgewählte Ergebnisse',
      readThesis: 'Arbeit lesen (PDF)',
    },
    compare: {
      title: 'Vorher und nachher',
      lead: 'Dieselben Seiten in der alten und der neuen Version.',
      before: 'Vorher',
      after: 'Nachher',
      phone: 'Handy',
      hint: 'Tippen zum Wechseln',
      enlarge: 'Vergrößern',
      close: 'Schließen',
    },
    notFound: {
      title: 'Seite nicht gefunden',
      text: 'Diese Seite gibt es nicht (mehr).',
      home: 'Zur Startseite',
    },
  },
  en: {
    meta: {
      title: 'Benjamin Mehl · Software products, product ownership and AI',
      description:
        "Benjamin Mehl, Master's student in Computer Science and Media (HdM Stuttgart). Developer with product ownership at Reitbuch.com, experience at Porsche and BMW. Working student from April 2027 in Stuttgart.",
    },
    skip: 'Skip to content',
    nav: { projects: 'Projects', experience: 'Experience', contact: 'Contact', menu: 'Menu' },
    theme: 'Toggle colour mode',
    langSwitch: { label: 'Deutsche Version', short: 'DE' },
    hero: {
      label: 'Working student from April 2027 · Stuttgart',
      lead: "I've been building software products since 2021, from the user's problem to the rollout.",
      sub: "Master's student in Computer Science and Media at HdM Stuttgart. At Reitbuch.com I'm responsible for technology and product for 800+ riding stables; before that, Porsche and BMW.",
      cv: 'CV',
      contact: 'Email me',
      photoAlt: 'Portrait of Benjamin Mehl',
    },
    projects: {
      title: 'Projects',
      more: 'More projects',
      showAll: (n: number) => `Show all projects (+${n})`,
      showLess: 'Show less',
      cta: 'View project',
    },
    experience: {
      title: 'Experience',
      items: [
        {
          when: '2021 – today',
          org: 'Reitbuch.com',
          role: 'Lead developer and product developer',
          detail: 'Technology and product of the booking platform for 800+ riding stables and over 100,000 users.',
          logo: LOGOS.reitbuch,
        },
        {
          when: '2024',
          org: 'BMW Group',
          role: 'Intern, software tooling',
          detail:
            'Built an application on my own that digitises vehicle data; contributed to an internal tool for vehicle testing.',
          logo: LOGOS.bmw,
        },
        {
          when: '2023 – 2024',
          org: 'Porsche AG',
          role: 'Intern and working student, agile software development',
          detail:
            'Contributed to the Porsche Private Network (PPN); user stories, KPIs and the international rollout of two-factor authentication in a SAFe setting.',
          logo: LOGOS.porsche,
        },
        {
          when: '2022 – 2023',
          org: 'Myta Media',
          role: 'Co-founder of a digital agency',
          note: 'Wound down to focus on my internship at Porsche and my studies.',
        },
      ],
      eduTitle: 'Education',
      education: [
        {
          when: '2026 – exp. 2028',
          org: 'HdM Stuttgart',
          role: 'M.Sc. Computer Science and Media',
          detail: 'Focus: machine learning and product management with AI.',
          logo: LOGOS.hdm,
          modules: MASTER_MODULES(false),
        },
        {
          when: '2021 – 2025',
          org: 'HdM Stuttgart',
          role: 'B.Sc. Media Informatics, grade 1.5 (German scale)',
          thesis: { label: "Bachelor's thesis: AppDecide", project: 'appdecide' },
          logo: LOGOS.hdm,
          modules: BACHELOR_MODULES(false),
        },
      ],
      modules: 'View modules',
      ongoing: 'ongoing',
      cv: 'Full details in my CV',
    },
    contact: {
      title: 'Contact',
      availability: 'Available from April 2027 as a working student, 15 hours a week, in the Stuttgart area.',
      cv: 'CV',
    },
    footer: { imprint: 'Legal notice', privacy: 'Privacy' },
    project: {
      problem: 'Problem',
      myRole: 'My role',
      result: 'Outcome',
      year: 'Year',
      role: 'Role',
      team: 'Team',
      stack: 'Stack',
      links: 'Links',
      next: 'Next project',
      back: 'All projects',
      steps: 'How it works',
      question: 'Research question',
      method: 'Approach',
      findings: 'Selected findings',
      readThesis: 'Read the thesis (PDF, German)',
    },
    compare: {
      title: 'Before and after',
      lead: 'The same pages in the old and the new version.',
      before: 'Before',
      after: 'After',
      phone: 'Phone',
      hint: 'Tap to switch',
      enlarge: 'Enlarge',
      close: 'Close',
    },
    notFound: {
      title: 'Page not found',
      text: 'This page does not exist (any more).',
      home: 'Back to the home page',
    },
  },
} as const;
