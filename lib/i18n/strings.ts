import type { Locale } from "./config";

/**
 * Interface strings (navigation, labels). Content such as the bio or tagline
 * lives in Sanity. Every key must exist in both languages: a missing string
 * is a type error, not a blank on the page.
 */
export interface UiStrings {
  /** Name of this language, written in itself, for the language switch. */
  languageName: string;
  skipToContent: string;
  nav: {
    label: string;
    home: string;
    work: string;
    about: string;
    contact: string;
  };
  /** Placeholder for missing content. Must not survive to launch. */
  toBeProvided: string;
  work: WorkStrings;
  home: { featuredLabel: string; allWork: string; contact: string };
  about: { location: string; languages: string; languageList: string; outlets: string };
  contact: { email: string; linkedin: string; muckRack: string };
  footer: { privacy: string };
  /** "{email}" is replaced with the contact address from Sanity. */
  privacy: { title: string; sections: { heading: string; paragraphs: string[] }[] };
}

/** Strings for the Work list. Plain strings only: they are passed to a Client Component. */
export interface WorkStrings {
  filtersLabel: string;
  topicLegend: string;
  formatLegend: string;
  allTopics: string;
  allFormats: string;
  /** "{count}" is replaced with the number of pieces shown. */
  resultCount: { one: string; other: string };
  noResults: string;
  empty: string;
  /** "{outlet}" is replaced with the outlet's name. */
  readOn: string;
  printPdf: string;
  printImage: string;
  viewPrint: string;
  closeViewer: string;
  backToWork: string;
}

export const uiStrings = {
  he: {
    languageName: "עברית",
    skipToContent: "דילוג לתוכן הראשי",
    nav: {
      label: "ניווט ראשי",
      home: "ראשי",
      work: "עבודות",
      about: "אודות",
      contact: "יצירת קשר",
    },
    toBeProvided: "TO BE PROVIDED",
    work: {
      filtersLabel: "סינון העבודות",
      topicLegend: "נושא",
      formatLegend: "סוג",
      allTopics: "כל הנושאים",
      allFormats: "כל הסוגים",
      resultCount: { one: "עבודה אחת", other: "{count} עבודות" },
      noResults: "אין עבודות שמתאימות לסינון הזה.",
      empty: "עדיין אין כאן עבודות.",
      readOn: "לקריאה ב-{outlet}",
      printPdf: "גרסת הדפוס (PDF)",
      printImage: "גרסת הדפוס (תמונה)",
      viewPrint: "לצפייה בעמוד המודפס",
      closeViewer: "סגירה",
      backToWork: "חזרה לכל העבודות",
    },
    home: {
      featuredLabel: "עבודות נבחרות",
      allWork: "לכל העבודות",
      contact: "ליצירת קשר",
    },
    about: {
      location: "מיקום",
      languages: "שפות",
      languageList: "עברית (שפת אם), אנגלית (ברמת שפת אם)",
      outlets: "כלי תקשורת",
    },
    contact: {
      email: "דואר אלקטרוני",
      linkedin: "LinkedIn",
      muckRack: "Muck Rack (כתבות באנגלית)",
    },
    footer: { privacy: "מדיניות פרטיות" },
    privacy: {
      title: "מדיניות פרטיות",
      sections: [
        { heading: "מי אחראי לאתר", paragraphs: ["יניב דורנבוש אחראי לאתר הזה. אפשר לפנות אליו בכתובת {email}."] },
        { heading: "בלי עוגיות ובלי מעקב", paragraphs: ["האתר לא שומר עוגיות (cookies), לא משתמש בכלי ניתוח או מעקב, ולא מטמיע תוכן משירותים אחרים."] },
        { heading: "אחסון", paragraphs: ["האתר מאוחסן אצל Vercel. כמו בכל אתר, השרת מקבל בעת הביקור מידע טכני, כמו כתובת ה-IP, השעה, העמוד המבוקש וסוג הדפדפן. המידע הזה נחוץ כדי להציג את האתר ולשמור על אבטחתו, ויניב לא משתמש בו כדי לזהות מבקרים."] },
        { heading: "תמונות ומסמכים", paragraphs: ["תמונות וסריקות של עמודי דפוס נטענות מהשרתים של Sanity, מערכת התוכן של האתר (cdn.sanity.io). הדפדפן מתחבר לשרתים האלה כדי לטעון אותן, ולכן גם הם מקבלים את כתובת ה-IP."] },
        { heading: "דואר אלקטרוני", paragraphs: ["אם תכתבו ליניב במייל, ההודעה והכתובת שלכם ישמשו רק כדי להשיב לכם, ולא יועברו לאף אחד."] },
        { heading: "הזכויות שלכם", paragraphs: ["אפשר לבקש לדעת איזה מידע אישי שמור עליכם, ולבקש לתקן או למחוק אותו, בפנייה לכתובת {email}. יש לכם גם זכות להגיש תלונה לרשות להגנת מידע."] },
      ],
    },
  },
  en: {
    languageName: "English",
    skipToContent: "Skip to main content",
    nav: {
      label: "Main navigation",
      home: "Home",
      work: "Work",
      about: "About",
      contact: "Contact",
    },
    toBeProvided: "TO BE PROVIDED",
    work: {
      filtersLabel: "Filter the work",
      topicLegend: "Topic",
      formatLegend: "Format",
      allTopics: "All topics",
      allFormats: "All formats",
      resultCount: { one: "1 piece", other: "{count} pieces" },
      noResults: "No pieces match these filters.",
      empty: "No pieces here yet.",
      readOn: "Read on {outlet}",
      printPdf: "Print version (PDF)",
      printImage: "Print version (image)",
      viewPrint: "View the printed page",
      closeViewer: "Close",
      backToWork: "Back to all work",
    },
    home: {
      featuredLabel: "Selected work",
      allWork: "All work",
      contact: "Get in touch",
    },
    about: {
      location: "Location",
      languages: "Languages",
      languageList: "Hebrew (native), English (native level)",
      outlets: "Outlets",
    },
    contact: {
      email: "Email",
      linkedin: "LinkedIn",
      muckRack: "Muck Rack (articles in English)",
    },
    footer: { privacy: "Privacy policy" },
    privacy: {
      title: "Privacy policy",
      sections: [
        { heading: "Who is responsible", paragraphs: ["Yaniv Dornbush is responsible for this website. You can reach him at {email}."] },
        { heading: "No cookies, no tracking", paragraphs: ["This site sets no cookies, uses no analytics or tracking tools, and embeds no content from other services."] },
        { heading: "Hosting", paragraphs: ["The site is hosted by Vercel. As with any website, the server receives technical data when you visit, such as your IP address, the time, the page requested and your browser type. This is needed to deliver the site and keep it secure, and Yaniv does not use it to identify visitors."] },
        { heading: "Images and documents", paragraphs: ["Images and print scans are loaded from the servers of Sanity, the content system behind the site (cdn.sanity.io). Your browser connects to those servers to load them, so they also receive your IP address."] },
        { heading: "Email", paragraphs: ["If you email Yaniv, your message and address are used only to reply to you and are not shared with anyone."] },
        { heading: "Your rights", paragraphs: ["You can ask what personal data about you is held, and ask for it to be corrected or deleted, by writing to {email}. You also have the right to complain to a data protection authority."] },
      ],
    },
  },
} satisfies Record<Locale, UiStrings>;

export function getUiStrings(locale: Locale): UiStrings {
  return uiStrings[locale];
}
