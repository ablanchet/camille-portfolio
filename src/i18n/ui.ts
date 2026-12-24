export type Lang = "fr" | "en";

export const ui = {
  fr: {
    htmlLang: "fr",
    projects: "Projets",
    about: "A propos",
    cv: "CV",
    contact: "Contact",
    tagline1: "Ingénierie Structures & Façades",
    tagline2: "Architecture",
    french: "French",
    english: "English",
    menu: "Menu",
    close: "Fermer",
    seeMore: "Voir d'autres images",
    back: "RETOUR AUX PROJETS",
    contactCaption: "Pour me contacter, merci de passer par LinkedIn.",
    contactProjects: "Voir tous les projets",
    contactCv: "Consulter le CV",
    linkedin: "profil linkedin",
    homeTitle: "Projets",
    aboutTitle: "A propos",
    cvTitle: "CV",
    contactTitle: "Contact",
  },
  en: {
    htmlLang: "en",
    projects: "Projects",
    about: "About",
    cv: "CV",
    contact: "Contact",
    tagline1: "Structures & Facades Engineering",
    tagline2: "Architecture",
    french: "French",
    english: "English",
    menu: "Menu",
    close: "Close",
    seeMore: "See more images",
    back: "BACK TO PROJECTS",
    contactCaption: "To get in touch, please contact me on LinkedIn.",
    contactProjects: "See all projects",
    contactCv: "View the CV",
    linkedin: "LinkedIn profile",
    homeTitle: "Projects",
    aboutTitle: "About",
    cvTitle: "CV",
    contactTitle: "Contact",
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
