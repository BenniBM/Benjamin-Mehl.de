export type Lang = 'de' | 'en';

export const EMAIL = 'benni.mehlbm@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/benjamin-mehl-089a2b227/';
export const GITHUB = 'https://github.com/BenniBM';

export const routes = {
  de: {
    home: '/',
    project: (slug: string) => `/projekte/${slug}`,
    imprint: '/impressum',
    privacy: '/datenschutz',
    cv: '/cv/CV-Benjamin-Mehl-DE.pdf',
    ids: { projects: 'projekte', experience: 'erfahrung', about: 'ueber-mich', contact: 'kontakt' },
  },
  en: {
    home: '/en',
    project: (slug: string) => `/en/projects/${slug}`,
    imprint: '/en/imprint',
    privacy: '/en/privacy',
    cv: '/cv/CV-Benjamin-Mehl-EN.pdf',
    ids: { projects: 'projects', experience: 'experience', about: 'about', contact: 'contact' },
  },
} as const;

export const ui = {
  de: {
    meta: {
      title: 'Benjamin Mehl – Software-Produkte, Produktverantwortung und KI',
      description:
        'Benjamin Mehl, Master Computer Science and Media (HdM Stuttgart). Entwickler mit Produktverantwortung bei Reitbuch.com, Praxis bei Porsche und BMW. Werkstudent ab April 2027 in Stuttgart.',
    },
    skip: 'Zum Inhalt springen',
    nav: { projects: 'Projekte', experience: 'Erfahrung', about: 'Über mich', contact: 'Kontakt', menu: 'Menü' },
    theme: 'Farbmodus wechseln',
    langSwitch: { label: 'English version', short: 'EN' },
    hero: {
      label: 'Werkstudent ab April 2027 · 15 h/Woche · Stuttgart',
      lead: 'Ich entwickle Software-Produkte – vom Nutzerproblem bis zum Rollout. Mit Produktverantwortung, Konzernerfahrung und',
      leadEm: 'KI im Alltag.',
      sub: 'Master Computer Science and Media an der HdM Stuttgart, Schwerpunkte Machine Learning und Produktmanagement mit KI.',
      cv: 'Lebenslauf (PDF)',
      contact: 'Kontakt',
      photoAlt: 'Porträt von Benjamin Mehl',
    },
    stats: [
      { n: '800+', t: 'Reitbetriebe auf der Plattform, die ich verantworte' },
      { n: '100.000+', t: 'Nutzer' },
      { n: 'Porsche · BMW', t: 'Praxis im Konzern' },
    ],
    projects: {
      title: 'Ausgewählte Projekte',
      more: 'Weitere Projekte',
      cta: 'Zum Projekt',
      count: (n: number) => `${String(n).padStart(2, '0')} Projekte`,
    },
    experience: {
      title: 'Erfahrung',
      note: 'Details stehen im Lebenslauf.',
      items: [
        {
          when: '03/2021 – heute',
          org: 'Reitbuch.com GmbH, Böblingen',
          role: 'Hauptverantwortlicher Entwickler und Produktentwickler (seit 2023)',
          text: 'Neuentwicklung der Plattform für über 800 Reitbetriebe und mehr als 100.000 Nutzer als Progressive Web App; verantwortlich für Technik und Produkt im Zweierteam.',
        },
        {
          when: '07/2024 – 11/2024',
          org: 'BMW Group, München',
          role: 'Praktikum Software-Tooling, E/E-Wirkkettenbestätigung',
          text: 'Mitarbeit an einer neuen Anwendung für Zugriffs- und Berechtigungsmanagement in der Fahrzeugentwicklung und an einem Tool für das Fehlermanagement.',
        },
        {
          when: '09/2023 – 06/2024',
          org: 'Porsche AG, Stuttgart',
          role: 'Praktikum, anschließend Werkstudent · Agile Softwareentwicklung, Identity & Access Management',
          text: 'User Stories, Produkt-KPIs und internationaler Rollout einer Zwei-Faktor-Authentifizierung, im Agile Release Train (SAFe).',
        },
        {
          when: '04/2022 – 08/2023',
          org: 'Myta Media, Stuttgart',
          role: 'Mitgründer',
          text: 'Mitgründer einer Digitalagentur.',
        },
      ],
      eduTitle: 'Ausbildung',
      education: [
        {
          when: '03/2026 – vsl. 02/2028',
          org: 'Hochschule der Medien Stuttgart',
          role: 'M.Sc. Computer Science and Media',
        },
        {
          when: '10/2021 – 03/2025',
          org: 'Hochschule der Medien Stuttgart',
          role: 'B.Sc. Medieninformatik, Note 1,5',
        },
      ],
    },
    principles: {
      title: 'Wie ich arbeite',
      items: [
        {
          title: 'Produkt denken',
          text: 'Ich starte beim Nutzerproblem und übersetze es in Anforderungen, User Stories und messbare KPIs. Praxis mit Scrum und SAFe bei Porsche.',
          labels: ['Requirements Engineering', 'User Stories', 'KPIs', 'Nutzerstudien', 'Scrum', 'SAFe'],
        },
        {
          title: 'Mit KI bauen',
          text: 'KI ist Teil meiner täglichen Arbeit: in der Entwicklung und im Produkt selbst, etwa bei Sprachagenten.',
          labels: [
            'Claude Code',
            'Cursor',
            'Spec-Driven Development (GitHub Spec Kit)',
            'LiveKit Agents',
            'Azure AI Voice Live',
          ],
        },
        {
          title: 'Sauber umsetzen',
          text: 'Ich entwickle Full-Stack und bringe Dinge in Produktion.',
          labels: ['TypeScript', 'Python', 'PHP', 'React', 'Next.js', 'CodeIgniter', 'Docker', 'Azure', 'AWS'],
        },
      ],
    },
    about: {
      title: 'Über mich',
      paragraphs: [
        'Ich studiere im Master Computer Science and Media an der Hochschule der Medien in Stuttgart, mit den Schwerpunkten Machine Learning und Produktmanagement mit KI. Seit 2021 arbeite ich bei Reitbuch.com und verantworte dort seit 2023 Technik und Produkt.',
        'Am meisten reizt mich die Stelle, an der Nutzerbedürfnisse, Produktentscheidungen und Technik zusammenkommen. [TODO: ein persönlicher Satz]',
        'Neben dem Studium: Klippenspringen, Fitness, Skifahren.',
      ],
    },
    contact: {
      title: 'Kontakt',
      availability:
        'Verfügbar ab April 2027 als Werkstudent, 15 h/Woche, vor Ort oder hybrid im Raum Stuttgart. Gern mit anschließender Masterarbeit im Unternehmen.',
      email: 'E-Mail',
      cvDe: 'Lebenslauf (Deutsch, PDF)',
      cvEn: 'Lebenslauf (Englisch, PDF)',
    },
    footer: { imprint: 'Impressum', privacy: 'Datenschutz' },
    project: {
      year: 'Jahr',
      role: 'Rolle',
      team: 'Team',
      stack: 'Stack',
      links: 'Links',
      next: 'Nächstes Projekt',
      back: 'Alle Projekte',
    },
    notFound: {
      title: 'Seite nicht gefunden',
      text: 'Diese Seite gibt es nicht (mehr).',
      home: 'Zur Startseite',
    },
  },
  en: {
    meta: {
      title: 'Benjamin Mehl – Software products, product ownership and AI',
      description:
        "Benjamin Mehl, Master's student in Computer Science and Media (HdM Stuttgart). Developer with product ownership at Reitbuch.com, experience at Porsche and BMW. Working student from April 2027 in Stuttgart.",
    },
    skip: 'Skip to content',
    nav: { projects: 'Projects', experience: 'Experience', about: 'About', contact: 'Contact', menu: 'Menu' },
    theme: 'Toggle colour mode',
    langSwitch: { label: 'Deutsche Version', short: 'DE' },
    hero: {
      label: 'Working student from April 2027 · 15 h/week · Stuttgart',
      lead: "I build software products – from the user's problem to the rollout. With product ownership, enterprise experience and",
      leadEm: 'AI in my daily work.',
      sub: "Master's student in Computer Science and Media at Stuttgart Media University (HdM), focusing on machine learning and product management with AI.",
      cv: 'CV (PDF)',
      contact: 'Contact',
      photoAlt: 'Portrait of Benjamin Mehl',
    },
    stats: [
      { n: '800+', t: "riding stables on the platform I'm responsible for" },
      { n: '100,000+', t: 'users' },
      { n: 'Porsche · BMW', t: 'enterprise experience' },
    ],
    projects: {
      title: 'Selected projects',
      more: 'More projects',
      cta: 'View project',
      count: (n: number) => `${String(n).padStart(2, '0')} projects`,
    },
    experience: {
      title: 'Experience',
      note: 'More detail in my CV.',
      items: [
        {
          when: '03/2021 – today',
          org: 'Reitbuch.com GmbH, Böblingen',
          role: 'Lead developer and product developer (since 2023)',
          text: 'Rebuilding the platform for more than 800 riding stables and over 100,000 users as a progressive web app; responsible for technology and product in a team of two.',
        },
        {
          when: '07/2024 – 11/2024',
          org: 'BMW Group, Munich',
          role: 'Intern, software tooling, E/E function chain validation',
          text: 'Worked on a new application for access and permission management in vehicle development and on a tool for issue management.',
        },
        {
          when: '09/2023 – 06/2024',
          org: 'Porsche AG, Stuttgart',
          role: 'Intern, then working student · agile software development, identity & access management',
          text: 'User stories, product KPIs and the international rollout of two-factor authentication, within an Agile Release Train (SAFe).',
        },
        {
          when: '04/2022 – 08/2023',
          org: 'Myta Media, Stuttgart',
          role: 'Co-founder',
          text: 'Co-founded a digital agency.',
        },
      ],
      eduTitle: 'Education',
      education: [
        {
          when: '03/2026 – exp. 02/2028',
          org: 'Stuttgart Media University (HdM)',
          role: 'M.Sc. Computer Science and Media',
        },
        {
          when: '10/2021 – 03/2025',
          org: 'Stuttgart Media University (HdM)',
          role: 'B.Sc. Media Informatics, grade 1.5 (German scale)',
        },
      ],
    },
    principles: {
      title: 'How I work',
      items: [
        {
          title: 'Thinking in products',
          text: "I start with the user's problem and turn it into requirements, user stories and measurable KPIs. Hands-on experience with Scrum and SAFe at Porsche.",
          labels: ['Requirements engineering', 'User stories', 'KPIs', 'User research', 'Scrum', 'SAFe'],
        },
        {
          title: 'Building with AI',
          text: 'AI is part of my daily work: in how I develop and in the product itself, for example in voice agents.',
          labels: [
            'Claude Code',
            'Cursor',
            'Spec-driven development (GitHub Spec Kit)',
            'LiveKit Agents',
            'Azure AI Voice Live',
          ],
        },
        {
          title: 'Shipping it properly',
          text: 'I work full-stack and get things into production.',
          labels: ['TypeScript', 'Python', 'PHP', 'React', 'Next.js', 'CodeIgniter', 'Docker', 'Azure', 'AWS'],
        },
      ],
    },
    about: {
      title: 'About me',
      paragraphs: [
        "I'm doing a Master's in Computer Science and Media at Stuttgart Media University, focusing on machine learning and product management with AI. I've worked at Reitbuch.com since 2021 and have been responsible for its technology and product since 2023.",
        'What interests me most is the point where user needs, product decisions and technology meet. [TODO: one personal sentence]',
        'Outside of university: cliff diving, fitness, skiing.',
      ],
    },
    contact: {
      title: 'Contact',
      availability:
        'Available from April 2027 as a working student, 15 hours a week, on site or hybrid in the Stuttgart area. Happy to write my Master’s thesis with the company afterwards.',
      email: 'Email',
      cvDe: 'CV (German, PDF)',
      cvEn: 'CV (English, PDF)',
    },
    footer: { imprint: 'Legal notice', privacy: 'Privacy' },
    project: {
      year: 'Year',
      role: 'Role',
      team: 'Team',
      stack: 'Stack',
      links: 'Links',
      next: 'Next project',
      back: 'All projects',
    },
    notFound: {
      title: 'Page not found',
      text: 'This page does not exist (any more).',
      home: 'Back to the home page',
    },
  },
} as const;
