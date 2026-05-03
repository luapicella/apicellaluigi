export const t = {
  en: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Experience',
      education: 'Education',
      contact: 'Contact',
    },
    hero: {
      greeting: "Hi, I'm",
      tagline: 'Navigating the cloud',
      role: 'Software Engineer',
      bio: 'I design and build cloud-native systems, scalable, reliable, and cost-efficient. Passionate about infrastructure as code, distributed systems, and turning complex architecture into simple solutions.',
      cta: 'Get in touch',
    },
    skills: { title: 'Skills & Stack' },
    experience: {
      title: 'Experience',
      garminDesc: 'Working in the cloud team within the marine division, building and maintaining cloud-native applications for connected marine devices.',
    },
    education: {
      title: 'Education',
      degree: "Bachelor's Degree in Computer Engineering",
    },
    contact: {
      title: 'Get in touch',
      subtitle: 'Open to interesting projects and opportunities. Feel free to reach out.',
      cta: 'Contact me',
    },
  },
  it: {
    nav: {
      about: 'About',
      skills: 'Skills',
      experience: 'Esperienza',
      education: 'Formazione',
      contact: 'Contatti',
    },
    hero: {
      greeting: 'Ciao, sono',
      tagline: 'Navigando il cloud',
      role: 'Software Engineer',
      bio: 'Progetto e realizzo sistemi cloud-native, scalabili, affidabili ed efficienti. Appassionato di infrastructure as code, sistemi distribuiti e di trasformare architetture complesse in soluzioni semplici.',
      cta: 'Contattami',
    },
    skills: { title: 'Competenze & Stack' },
    experience: {
      title: 'Esperienza',
      garminDesc: 'Lavoro nel team cloud della divisione marine, sviluppando e mantenendo applicazioni cloud-native per dispositivi marini connessi.',
    },
    education: {
      title: 'Formazione',
      degree: 'Laurea Triennale in Ingegneria Informatica',
    },
    contact: {
      title: 'Contattami',
      subtitle: 'Aperto a progetti interessanti e nuove opportunità. Non esitare a scrivermi.',
      cta: 'Scrivimi',
    },
  },
}

export type Lang = keyof typeof t
