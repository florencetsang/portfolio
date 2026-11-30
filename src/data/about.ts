import type { L } from '../i18n/utils';

/**
 * Everything on the About page. Edit freely; each text has English and Chinese versions.
 * Entries marked TODO are placeholders: replace them with your real details.
 */

export const about = {
  headline: {
    en: 'Hi, I’m Florence, a software engineer who loves building things that help people.',
    'zh-hant': '你好，我是 Florence，一位熱愛開發實用軟件的工程師。',
  } satisfies L,

  /** Short version shown on the homepage. */
  intro: {
    en: [
      'I’m a Hong Kong–based software engineer who designs and builds web and mobile apps end to end, from the first conversation to the launched product and beyond.',
      'I enjoy working closely with small teams, churches and non-profits, turning messy processes into simple tools that people actually enjoy using.',
    ],
    'zh-hant': [
      '我是一位駐香港的軟件工程師，由第一次傾談到產品上線及之後的維護，全程負責網頁及手機應用的設計與開發。',
      '我喜歡與小型團隊、教會及非牟利機構緊密合作，把繁複的流程變成大家樂於使用的簡單工具。',
    ],
  } satisfies L<string[]>,

  /** Longer version shown on the About page (after the intro). TODO: personalise. */
  story: {
    en: [
      'My projects range from a GPS-guided event app used on a moving Hong Kong tram, to AI-powered news briefings and a privacy-first planning tool built at a FaithTech hackathon.',
      'I care about the details that make software trustworthy: clear communication, sensible costs, good security, accessibility, and code that is tested and documented so you are never locked in.',
      'Outside of coding, TODO: add a personal touch here (hobbies, church, what drives you…).',
    ],
    'zh-hant': [
      '我的作品包括在行駛中的電車上使用、按 GPS 導航的活動應用，AI 個人化新聞簡報，以及在 FaithTech 黑客松中開發、重視私隱的小組規劃工具。',
      '我重視令軟件值得信賴的細節：清晰溝通、合理成本、良好保安、無障礙設計，以及經過測試並附有文件的程式碼，讓您不會被綁死。',
      '工作以外，TODO：在這裏加上個人化的介紹（興趣、教會、推動您的動力……）。',
    ],
  } satisfies L<string[]>,

  values: [
    {
      title: { en: 'Clear communication', 'zh-hant': '清晰溝通' },
      body: {
        en: 'Plain-language updates every week, in English or Cantonese.',
        'zh-hant': '每週以淺白的英文或廣東話匯報進度。',
      },
    },
    {
      title: { en: 'Honest pricing', 'zh-hant': '誠實報價' },
      body: { en: 'Fixed quotes, no hidden fees, and advice on keeping running costs low.', 'zh-hant': '固定報價、沒有隱藏收費，並建議如何降低營運成本。' },
    },
    {
      title: { en: 'Quality you can trust', 'zh-hant': '值得信賴的品質' },
      body: {
        en: 'Tested, secure, accessible software that you fully own.',
        'zh-hant': '經過測試、安全、無障礙，而且完全屬於您的軟件。',
      },
    },
  ] satisfies { title: L; body: L }[],
};

export interface TimelineItem {
  period: string;
  title: L;
  org: L;
  description: L;
}

/** Work experience, newest first. TODO: replace placeholders with your real history. */
export const experience: TimelineItem[] = [
  {
    period: '2026 – Present',
    title: { en: 'Freelance Software Engineer', 'zh-hant': '自由工作軟件工程師' },
    org: { en: 'Self-employed · Hong Kong', 'zh-hant': '自僱 · 香港' },
    description: {
      en: 'Designing and building web, mobile and AI products for churches, communities and small organisations, including Tram Caroling, Word to Victory and Panorist.',
      'zh-hant': '為教會、社群及小型機構設計及開發網頁、手機及 AI 產品，包括電車報佳音、Word to Victory 及 Panorist。',
    },
  },
  {
    period: '2026',
    title: { en: 'Hackathon participant', 'zh-hant': '黑客松參加者' },
    org: { en: 'FaithTech Hong Kong Hackathon', 'zh-hant': 'FaithTech 香港黑客松' },
    description: {
      en: 'Built Leading Well, a privacy-first AI planning assistant for small-group leaders.',
      'zh-hant': '開發 Leading Well：一個重視私隱、為小組領袖而設的 AI 規劃助手。',
    },
  },
  {
    period: 'TODO – TODO',
    title: { en: 'Software Engineer (TODO: job title)', 'zh-hant': '軟件工程師（TODO：職位）' },
    org: { en: 'TODO: Company name', 'zh-hant': 'TODO：公司名稱' },
    description: {
      en: 'TODO: one or two sentences about what you built, the scale, and the impact.',
      'zh-hant': 'TODO：用一兩句描述您開發的系統、規模及成果。',
    },
  },
];

/** Education and certifications. TODO: replace placeholders. */
export const education: TimelineItem[] = [
  {
    period: 'TODO',
    title: { en: 'TODO: Degree, e.g. BEng Computer Science', 'zh-hant': 'TODO：學位，例如電腦科學工程學士' },
    org: { en: 'TODO: University', 'zh-hant': 'TODO：大學' },
    description: { en: '', 'zh-hant': '' },
  },
];
