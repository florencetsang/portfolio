/**
 * Site-wide settings. Edit this file to change your name, contact details and links.
 * Anything left as an empty string ('') is hidden on the site automatically.
 */
export const site = {
  name: 'Florence Tsang Studio',
  /** Your personal name (About page, avatar initials, founder in search data). */
  person: 'Florence Tsang',
  /** Shown in the browser tab and in search results. */
  title: {
    en: 'Florence Tsang Studio · Software Engineer for Hire',
    'zh-hant': 'Florence Tsang Studio · 軟件工程顧問',
  },
  description: {
    en: 'I design and build reliable web and mobile apps for small businesses, churches, non-profits and startups in Hong Kong and beyond.',
    'zh-hant': '我為香港及海外的中小企、教會、非牟利機構和初創公司設計並開發穩定可靠的網頁及手機應用程式。',
  },
  location: { en: 'Hong Kong · working remotely worldwide', 'zh-hant': '香港 · 可遙距合作' },

  contact: {
    // TODO: replace with your real email address.
    email: 'hello@example.com',
    /** International format, digits only (used for the wa.me link). */
    whatsapp: '85295578375',
    whatsappDisplay: '+852 9557 8375',
    linkedin: 'https://www.linkedin.com/in/florencesytsang/',
    github: 'https://github.com/florencetsang',
  },

  /**
   * Formspree form ID, e.g. 'xyzabcd' from https://formspree.io/f/xyzabcd.
   * TODO: create a free form at https://formspree.io and paste the ID here.
   */
  formspreeId: '',

  /** Optional booking link (Calendly, Cal.com…). Leave '' to point "Book a call" at the contact section. */
  bookingUrl: '',

  /** Optional CV / résumé. Put the PDF in /public (e.g. public/cv.pdf) and set '/cv.pdf'. */
  cvUrl: '',

  /** Optional profile photo in /public (e.g. '/profile.jpg'). Leave '' to show your initials. */
  photo: '/profile.jpg',
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.contact.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
