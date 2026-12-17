export type Lang = 'fr' | 'en';

interface TimelineStepT {
  label: string;
  title: string;
  description: string;
}

export interface Translations {
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    formation: string;
    experience: string;
    awards: string;
    contact: string;
    notes: string;
    musicPlay: string;
    musicPause: string;
    musicLabel: string;
    musicActive: string;
    musicError: string;
    themeChange: string;
    themeLight: string;
    themeOcean: string;
    themeDark: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scroll: string;
    primaryCta: string;
    portraitAlt: string;
  };
  intro: {
    eyebrow: string;
    name: string;
    role: string;
    enterWithMusic: string;
    enterWithoutMusic: string;
    keyboardHint: string;
    photosLabel: string;
    photoAlt: string;
    selectPhoto: string;
    previousPhoto: string;
    nextPhoto: string;
    playPhotos: string;
    pausePhotos: string;
  };
  about: {
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    p3: string;
    p4: string;
    cvView: string;
    cvDownload: string;
    photosLabel: string;
    photoAlt: string;
    photoPrevious: string;
    photoNext: string;
    photoPlay: string;
    photoPause: string;
  };
  timeline: {
    label: string;
    steps: TimelineStepT[];
  };
  projects: {
    eyebrow: string;
    title: string;
    visitSite: string;
    upcoming: string;
    techLabel: string;
    presentation: string;
    deployed: string;
    inProgress: string;
    imagePlaceholder: string;
    filterLabel: string;
    filterAll: string;
    filterWeb: string;
    filterDataMl: string;
    filterTeam: string;
  };
  projectDetail: {
    back: string;
    keyFeatures: string;
    code: string;
    demo: string;
    explore: string;
    notFound: string;
    backHome: string;
  };
  skills: {
    eyebrow: string;
    title: string;
    intro: string;
    categoriesLabel: string;
    applied: string;
    fundamentals: string;
    learning: string;
  };
  awards: {
    eyebrow: string;
    title: string;
    subtitle: string;
    empty: string;
    listLabel: string;
    previous: string;
    next: string;
    play: string;
    pause: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    infoTitle: string;
    formTitle: string;
    phoneLabel: string;
    locationLabel: string;
    firstName: string;
    lastName: string;
    email: string;
    subject: string;
    message: string;
    send: string;
    sending: string;
    requiredError: string;
    emailError: string;
    success: string;
    error: string;
  };
  footer: {
    credit: string;
    views: string;
  };
  notFound: {
    code: string;
    title: string;
    back: string;
  };
  notesPage: {
    back: string;
    eyebrow: string;
    title: string;
    intro: string;
    previewPlaceholder: string;
    preview: string;
    empty: string;
  };
  palette: {
    placeholder: string;
    noResults: string;
  };
  formation: {
    eyebrow: string;
    title: string;
    ongoing: string;
    completed: string;
    valedictorian: string;
  };
  experience: {
    eyebrow: string;
    title: string;
    intro: string;
  };
}

export const translations: Record<Lang, Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      skills: 'Compétences',
      formation: 'Formation',
      experience: 'Expérience',
      awards: 'Distinctions',
      contact: 'Contact',
      notes: 'Notes',
      musicPlay: 'Activer la musique',
      musicPause: 'Mettre la musique en pause',
      musicLabel: 'Musique',
      musicActive: 'Son actif',
      musicError: 'Impossible de lire la musique. Vérifie le fichier public/audio/portfolio.mp3.',
      themeChange: 'Changer de thème',
      themeLight: 'Passer au thème clair',
      themeOcean: 'Passer au thème océan',
      themeDark: 'Passer au thème sombre',
    },
    hero: {
      eyebrow: 'développement web · parcours ML Engineer',
      title: 'Développeur web full-stack & ML Engineer en devenir.',
      subtitle:
        "Je conçois des applications web complètes avec React, Laravel et PHP/MySQL. En parallèle, je me forme au Machine Learning à l’Académie des Mathématiques Appliquées pour enrichir mon expertise et créer des solutions intelligentes.",
      scroll: 'scroller pour me découvrir',
      primaryCta: 'Découvrir mon parcours',
      portraitAlt: 'Portrait de Juste Vivien Sèdjro AGBO',
    },
    intro: {
      eyebrow: 'portfolio de',
      name: 'Vivien Agbo',
      role: 'Développeur web full-stack · parcours ML Engineer',
      enterWithMusic: 'Entrer avec la musique',
      enterWithoutMusic: 'Entrer sans musique',
      keyboardHint: 'Appuyez sur Entrée pour continuer',
      photosLabel: 'Photos de Vivien AGBO',
      photoAlt: 'Portrait de Vivien AGBO',
      selectPhoto: 'Sélectionner la photo',
      previousPhoto: 'Photo précédente',
      nextPhoto: 'Photo suivante',
      playPhotos: 'Reprendre le défilement des photos',
      pausePhotos: 'Mettre le défilement des photos en pause',
    },
    about: {
      eyebrow: 'qui suis-je ?',
      title: 'À propos de moi',
      p1: "Mon parcours commence par une curiosité pour les sciences et les systèmes qui nous entourent. En étudiant l'hydrologie quantitative et la gestion intégrée des ressources en eau à l'INE, j'ai appris à analyser des phénomènes complexes et à m'appuyer sur les données.",
      p2: "Cette formation m'a donné envie d'aller plus loin : transformer l'analyse en outils concrets et accessibles. Je me suis tourné vers le développement web pour concevoir des applications complètes, avec React, Laravel, PHP/MySQL et des API REST.",
      p3: "Ce qui me motive, c'est de comprendre un problème dans son ensemble, puis de construire une solution utile. Aujourd'hui, j'approfondis aussi le Machine Learning à l'Académie des Mathématiques Appliquées pour intégrer l'IA à des projets concrets.",
      p4: "Je garde le même fil conducteur : mettre les sciences, les données et le numérique au service de solutions simples, fiables et utiles au quotidien.",
      cvView: 'Voir mon CV',
      cvDownload: 'Télécharger mon CV',
      photosLabel: 'Photos de Vivien AGBO',
      photoAlt: 'Portrait de Vivien AGBO',
      photoPrevious: 'Photo précédente',
      photoNext: 'Photo suivante',
      photoPlay: 'Reprendre le défilement des photos',
      photoPause: 'Mettre le défilement des photos en pause',
    },
    timeline: {
      label: 'parcours',
      steps: [
        {
          label: 'formation',
          title: 'Hydrologie quantitative',
          description:
            "Licence en hydrologie quantitative et gestion intégrée des ressources en eau à l'Institut National de l'Eau (INE), UAC.",
        },
        {
          label: 'v1.0',
          title: 'Book-In — premier projet full-stack',
          description:
            "Premiers pas en développement web : structuration d'une base de données, logique serveur, interface complète.",
        },
        {
          label: 'v2.0',
          title: 'BiblioPro',
          description:
            'Système complet conçu et déployé en 8 jours — React, Laravel, tests automatisés, mise en production réelle.',
        },
        {
          label: 'en cours',
          title: 'Parcours ML Engineer (AMA)',
          description:
            "Programme d'Introduction à l'Intelligence Artificielle de l'Académie des Mathématiques Appliquées, demi-boursier.",
        },
      ],
    },
    projects: {
      eyebrow: 'section: projets',
      title: 'Quelques-uns de mes travaux récents',
      visitSite: 'visiter le site',
      upcoming: 'à venir',
      techLabel: 'technologies',
      presentation: 'Présentation',
      deployed: 'déployé',
      inProgress: 'en cours',
      imagePlaceholder: 'Aperçu à ajouter',
      filterLabel: 'Filtrer les projets par catégorie',
      filterAll: 'Tous',
      filterWeb: 'Web',
      filterDataMl: 'Data/ML',
      filterTeam: 'Équipe',
    },
    projectDetail: {
      back: 'retour aux projets',
      keyFeatures: 'fonctionnalités clés',
      code: 'Code source',
      demo: 'Voir la démo',
      explore: 'Découvrir le projet',
      notFound: 'Projet introuvable.',
      backHome: "← retour à l'accueil",
    },
    skills: {
      eyebrow: 'section: compétences',
      title: 'Technologies et outils que j\'utilise',
      intro: 'Mes compétences, classées par domaine et présentées avec leur niveau actuel.',
      categoriesLabel: 'Catégories de compétences',
      applied: 'Appliqué en projet',
      fundamentals: 'Fondamentaux',
      learning: 'En apprentissage',
    },
    awards: {
      eyebrow: 'section: distinctions',
      title: 'Distinctions & Récompenses',
      subtitle: 'Reconnaissance pour le travail accompli',
      empty: 'Aucune distinction pour l’instant — ajoute-en dans src/data/awards.ts.',
      listLabel: 'Certificats et distinctions',
      previous: 'Certificats précédents',
      next: 'Certificats suivants',
      play: 'Reprendre le défilement automatique',
      pause: 'Mettre le défilement automatique en pause',
    },
    contact: {
      eyebrow: 'section: contact',
      title: 'Discutons de votre projet',
      infoTitle: 'Informations de contact',
      formTitle: 'Envoyez-moi un message',
      phoneLabel: 'Téléphone',
      locationLabel: 'Localisation',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Email',
      subject: 'Sujet',
      message: 'Message',
      send: 'envoyer',
      sending: 'envoi...',
      requiredError: 'Veuillez remplir tous les champs.',
      emailError: 'Veuillez saisir une adresse email valide.',
      success: 'Message envoyé ! Je vous répondrai bientôt.',
      error: "Erreur lors de l'envoi. Réessayez ou contactez-moi directement par email.",
    },
    footer: {
      credit: '© 2026 Vivien AGBO. Tous droits réservés.',
      views: 'Visiteurs (24 h)',
    },
    notFound: {
      code: 'error: 404 · not found',
      title: "Cette page n'existe pas",
      back: "← retour à l'accueil",
    },
    notesPage: {
      back: "← retour à l'accueil",
      eyebrow: 'Section: notes',
      title: 'Notes',
      intro:
        "Ce que j'apprends au fil du parcours ML Engineer (AMA): modèles, algorithmes, difficultés rencontrées.",
      previewPlaceholder: 'Colle un lien pour prévisualiser...',
      preview: 'aperçu',
      empty: "Aucun lien pour l'instant — ajoute-en dans src/data/notes.ts.",
    },
    palette: {
      placeholder: 'Rechercher une action...',
      noResults: 'Aucun résultat.',
    },
    formation: {
      eyebrow: 'section: formation',
      title: 'Formation',
      ongoing: 'En cours',
      completed: 'Terminé',
      valedictorian: 'Major de promotion',
    },
    experience: {
      eyebrow: 'section: expérience',
      title: 'Expériences professionnelles',
      intro: 'Des expériences de terrain qui nourrissent mon approche de la donnée, des systèmes et de la résolution de problèmes concrets.',
    },
  },
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      formation: 'Education',
      experience: 'Experience',
      awards: 'Awards',
      contact: 'Contact',
      notes: 'Notes',
      musicPlay: 'Play music',
      musicPause: 'Pause music',
      musicLabel: 'Music',
      musicActive: 'Sound on',
      musicError: 'Unable to play music. Check the file public/audio/portfolio.mp3.',
      themeChange: 'Change theme',
      themeLight: 'Switch to light theme',
      themeOcean: 'Switch to ocean theme',
      themeDark: 'Switch to dark theme',
    },
    hero: {
      eyebrow: 'web development · ML Engineer track',
      title: 'Full-stack web developer & aspiring ML Engineer.',
      subtitle:
        'I build end-to-end web applications with React, Laravel, and PHP/MySQL. Alongside that, I am training in Machine Learning at the Académie des Mathématiques Appliquées to expand my expertise and create intelligent solutions.',
      scroll: 'scroll to discover me',
      primaryCta: 'Discover my journey',
      portraitAlt: 'Portrait of Juste Vivien Sèdjro AGBO',
    },
    intro: {
      eyebrow: 'portfolio of',
      name: 'Vivien Agbo',
      role: 'Full-stack web developer · ML Engineer track',
      enterWithMusic: 'Enter with music',
      enterWithoutMusic: 'Enter without music',
      keyboardHint: 'Press Enter to continue',
      photosLabel: 'Photos of Vivien AGBO',
      photoAlt: 'Portrait of Vivien AGBO',
      selectPhoto: 'Select photo',
      previousPhoto: 'Previous photo',
      nextPhoto: 'Next photo',
      playPhotos: 'Resume photo slideshow',
      pausePhotos: 'Pause photo slideshow',
    },
    about: {
      eyebrow: 'who am I?',
      title: 'About Me',
      p1: "My journey began with a curiosity about science and the systems around us. Studying quantitative hydrology and integrated water resource management at INE taught me to analyze complex situations and rely on data.",
      p2: "That background made me want to go further: turning analysis into practical, accessible tools. I moved into web development to build complete applications with React, Laravel, PHP/MySQL, and REST APIs.",
      p3: "What motivates me is understanding a problem as a whole, then building a useful solution. I am also deepening my Machine Learning skills at the Académie des Mathématiques Appliquées to bring AI into practical projects.",
      p4: "The thread running through it all is the same: using science, data, and technology to create simple, reliable tools that make a difference in everyday life.",
      cvView: 'View Resume',
      cvDownload: 'Download Resume',
      photosLabel: 'Photos of Vivien AGBO',
      photoAlt: 'Portrait of Vivien AGBO',
      photoPrevious: 'Previous photo',
      photoNext: 'Next photo',
      photoPlay: 'Resume photo rotation',
      photoPause: 'Pause photo rotation',
    },
    timeline: {
      label: 'journey',
      steps: [
        {
          label: 'education',
          title: 'Quantitative Hydrology',
          description:
            "Bachelor's degree in quantitative hydrology and integrated water resource management at the Institut National de l'Eau (INE), UAC.",
        },
        {
          label: 'v1.0',
          title: 'Book-In — first full-stack project',
          description:
            'First steps in web development: relational database design, server-side logic, a complete working interface.',
        },
        {
          label: 'v2.0',
          title: 'BiblioPro',
          description:
            'A complete system designed and deployed in 8 days — React, Laravel, automated tests, real production deployment.',
        },
        {
          label: 'ongoing',
          title: 'ML Engineer track (AMA)',
          description:
            'Introduction to Artificial Intelligence Program at the Académie des Mathématiques Appliquées, partial scholarship.',
        },
      ],
    },
    projects: {
      eyebrow: 'section: projects',
      title: 'Some of my recent work',
      visitSite: 'visit site',
      upcoming: 'coming up',
      techLabel: 'technologies',
      presentation: 'Presentation',
      deployed: 'deployed',
      inProgress: 'in progress',
      imagePlaceholder: 'Preview to be added',
      filterLabel: 'Filter projects by category',
      filterAll: 'All',
      filterWeb: 'Web',
      filterDataMl: 'Data/ML',
      filterTeam: 'Team',
    },
    projectDetail: {
      back: 'back to projects',
      keyFeatures: 'key features',
      code: 'Source code',
      demo: 'View demo',
      explore: 'Explore project',
      notFound: 'Project not found.',
      backHome: '← back home',
    },
    skills: {
      eyebrow: 'section: skills',
      title: 'Technologies and tools I use',
      intro: 'My skills, grouped by field and shown with their current level.',
      categoriesLabel: 'Skill categories',
      applied: 'Applied in projects',
      fundamentals: 'Fundamentals',
      learning: 'Currently learning',
    },
    awards: {
      eyebrow: 'section: awards',
      title: 'Awards & Recognition',
      subtitle: 'Recognition for the work put in',
      empty: 'No awards yet — add some in src/data/awards.ts.',
      listLabel: 'Certificates and awards',
      previous: 'Previous certificates',
      next: 'Next certificates',
      play: 'Resume automatic scrolling',
      pause: 'Pause automatic scrolling',
    },
    contact: {
      eyebrow: 'section: contact',
      title: "Let's talk about your project",
      infoTitle: 'Contact information',
      formTitle: 'Send me a message',
      phoneLabel: 'Phone',
      locationLabel: 'Location',
      firstName: 'First name',
      lastName: 'Last name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      send: 'send',
      sending: 'sending...',
      requiredError: 'Please fill in all fields.',
      emailError: 'Please enter a valid email address.',
      success: "Message sent! I'll get back to you soon.",
      error: 'Something went wrong. Try again or email me directly.',
    },
    footer: {
      credit: '© 2026 Vivien AGBO. All rights reserved.',
      views: 'Visitors (24h)',
    },
    notFound: {
      code: 'error: 404 · not found',
      title: "This page doesn't exist",
      back: '← back home',
    },
    notesPage: {
      back: '← back home',
      eyebrow: 'ML journal',
      title: 'Notes',
      intro:
        "What I'm learning along the ML Engineer track (AMA): models, algorithms, pitfalls along the way.",
      previewPlaceholder: 'Paste a link to preview...',
      preview: 'preview',
      empty: 'No links yet — add one in src/data/notes.ts.',
    },
    palette: {
      placeholder: 'Search for an action...',
      noResults: 'No results.',
    },
    formation: {
      eyebrow: 'section: education',
      title: 'Education',
      ongoing: 'Ongoing',
      completed: 'Completed',
      valedictorian: 'Top of the class',
    },
    experience: {
      eyebrow: 'section: experience',
      title: 'Professional experience',
      intro: 'Hands-on experience that shapes my approach to data, systems, and solving real-world problems.',
    },
  },
};
