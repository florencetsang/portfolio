import type { L } from '../i18n/utils';
import type { IconName } from '../components/Icon.astro';

/**
 * Edit everything on the homepage here (except projects and blog posts, which are in src/content/).
 * Every text has an English (`en`) and Traditional Chinese (`'zh-hant'`) version.
 */

export interface Service {
  icon: IconName;
  title: L;
  description: L;
  idealFor: L;
  points: L<string[]>;
}

export const services: Service[] = [
  {
    icon: 'globe',
    title: { en: 'Websites & web apps', 'zh-hant': '網站及網頁應用程式' },
    description: {
      en: 'Fast, secure, mobile-friendly web applications: booking systems, member portals, dashboards and internal tools.',
      'zh-hant': '快速、安全、手機友善的網頁應用：預約系統、會員平台、數據儀表板及內部工具。',
    },
    idealFor: { en: 'Businesses replacing spreadsheets & manual work', 'zh-hant': '想取代試算表及人手流程的機構' },
    points: {
      en: ['User accounts & permissions', 'Admin dashboards', 'Payments & integrations'],
      'zh-hant': ['用戶帳戶及權限', '管理後台', '付款及系統整合'],
    },
  },
  {
    icon: 'smartphone',
    title: { en: 'Mobile apps', 'zh-hant': '手機應用程式' },
    description: {
      en: 'One codebase for iPhone, Android and the web, either as an installable PWA or a native app in the App Store.',
      'zh-hant': '一套程式碼同時支援 iPhone、Android 及網頁：可安裝的 PWA 或上架 App Store 的原生應用。',
    },
    idealFor: { en: 'Communities, events & member services', 'zh-hant': '社群、活動及會員服務' },
    points: {
      en: ['Push notifications', 'Offline support', 'GPS & maps'],
      'zh-hant': ['推送通知', '離線使用', 'GPS 及地圖'],
    },
  },
  {
    icon: 'sparkles',
    title: { en: 'AI & automation', 'zh-hant': 'AI 及自動化' },
    description: {
      en: 'Practical AI features that save hours every week: summarising, drafting, classifying and scheduled reports, with privacy built in.',
      'zh-hant': '每週為您節省數小時的實用 AI 功能：摘要、草擬、分類及定時報告，並重視私隱保障。',
    },
    idealFor: { en: 'Teams drowning in repetitive tasks', 'zh-hant': '被重複工作淹沒的團隊' },
    points: {
      en: ['ChatGPT / Gemini integration', 'Automated reports', 'Data privacy safeguards'],
      'zh-hant': ['ChatGPT／Gemini 整合', '自動化報告', '資料私隱保障'],
    },
  },
  {
    icon: 'rocket',
    title: { en: 'MVPs for startups', 'zh-hant': '初創 MVP 開發' },
    description: {
      en: 'Validate your idea quickly with a working product you can put in front of real users and investors, built to grow rather than be thrown away.',
      'zh-hant': '以可運作的產品快速驗證您的構思，讓真實用戶及投資者試用，並為日後擴展打好基礎。',
    },
    idealFor: { en: 'Founders with an idea to test', 'zh-hant': '有構思想驗證的創辦人' },
    points: {
      en: ['Clickable prototype in weeks', 'Low running costs', 'Clean, documented code'],
      'zh-hant': ['數星期內完成可試用原型', '低營運成本', '整潔、有文件的程式碼'],
    },
  },
  {
    icon: 'heart',
    title: { en: 'Church & non-profit tech', 'zh-hant': '教會及非牟利機構科技' },
    description: {
      en: 'Tools for ministries and charities: event apps, sign-up forms, volunteer rosters and Bible-study resources, on a sensible budget.',
      'zh-hant': '為教會及慈善機構打造的工具：活動應用、報名表、義工編更及查經資源，預算合理。',
    },
    idealFor: { en: 'Churches, ministries & NGOs', 'zh-hant': '教會、福音機構及非政府組織' },
    points: {
      en: ['Bilingual (EN / 中文)', 'Simple for volunteers', 'Near-zero hosting cost'],
      'zh-hant': ['中英雙語', '義工易於使用', '近乎零託管成本'],
    },
  },
  {
    icon: 'wrench',
    title: { en: 'Maintenance & tech advice', 'zh-hant': '系統維護及技術顧問' },
    description: {
      en: 'Keep your existing system healthy: bug fixes, upgrades, performance and security reviews, or a second opinion before you hire a vendor.',
      'zh-hant': '保持現有系統運作良好：修正錯誤、升級、效能及安全檢查，或在聘請供應商前提供第二意見。',
    },
    idealFor: { en: 'Organisations without an in-house developer', 'zh-hant': '沒有內部開發人員的機構' },
    points: {
      en: ['Monthly support plans', 'Code & security review', 'Vendor / quote review'],
      'zh-hant': ['每月支援計劃', '程式碼及安全審查', '供應商報價審閱'],
    },
  },
];

export interface Step {
  title: L;
  description: L;
}

export const process: Step[] = [
  {
    title: { en: 'Discover', 'zh-hant': '了解需要' },
    description: {
      en: 'A free call to understand your goals, users and budget. I will tell you honestly if software is the right answer.',
      'zh-hant': '免費通話了解您的目標、用戶及預算。我會坦白告訴您軟件是否合適的方案。',
    },
  },
  {
    title: { en: 'Plan & design', 'zh-hant': '規劃及設計' },
    description: {
      en: 'A clear written proposal with scope, timeline and a fixed price, followed by wireframes you can click through.',
      'zh-hant': '清晰的書面建議書，列明範圍、時間表及固定報價，再提供可點擊的線框圖。',
    },
  },
  {
    title: { en: 'Build', 'zh-hant': '開發' },
    description: {
      en: 'Weekly progress updates and a live preview link, so you see real progress and can give feedback early.',
      'zh-hant': '每週進度更新及即時預覽連結，讓您看到實際進度並及早提出意見。',
    },
  },
  {
    title: { en: 'Launch', 'zh-hant': '上線' },
    description: {
      en: 'Testing, deployment, domain set-up and training for your team. You own the code and all accounts.',
      'zh-hant': '測試、部署、網域設定及團隊培訓。程式碼及所有帳戶均屬於您。',
    },
  },
  {
    title: { en: 'Support', 'zh-hant': '持續支援' },
    description: {
      en: 'Free bug fixes after launch, then optional monthly care plans for updates, hosting and new features.',
      'zh-hant': '上線後提供免費錯誤修正，之後可選擇每月維護計劃，包括更新、託管及新功能。',
    },
  },
];

export const skills: { group: L; items: string[] }[] = [
  {
    group: { en: 'Frontend', 'zh-hant': '前端' },
    items: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Astro', 'PWA'],
  },
  {
    group: { en: 'Mobile', 'zh-hant': '手機' },
    items: ['React Native', 'Expo', 'Web Push', 'Offline-first'],
  },
  {
    group: { en: 'Backend & data', 'zh-hant': '後端及數據' },
    items: ['Node.js', 'PostgreSQL', 'Supabase', 'Neon', 'REST APIs', 'Realtime'],
  },
  {
    group: { en: 'AI', 'zh-hant': 'AI' },
    items: ['OpenAI API', 'Google Gemini', 'Prompt design', 'AI-assisted workflows'],
  },
  {
    group: { en: 'Cloud & quality', 'zh-hant': '雲端及品質' },
    items: ['Vercel', 'Cloudflare', 'GitHub Actions', 'Playwright', 'Vitest'],
  },
];

export interface Testimonial {
  quote: L;
  name: string;
  role: L;
}

/**
 * Add real client quotes here. The section stays hidden while this list is empty.
 * Example:
 * {
 *   quote: { en: 'Florence understood exactly what we needed…', 'zh-hant': 'Florence 完全明白我們的需要……' },
 *   name: 'Jane Chan',
 *   role: { en: 'Event organiser, ABC Church', 'zh-hant': 'ABC 教會活動統籌' },
 * },
 */
export const testimonials: Testimonial[] = [];

// TODO: check the pricing ("from around HK$15,000") and languages in these answers match how you work.
export const faqs: { q: L; a: L }[] = [
  {
    q: { en: 'How much does a project cost?', 'zh-hant': '一個項目的費用是多少？' },
    a: {
      en: 'It depends on scope. Most projects are quoted at a fixed price after our free discovery call, so there are no surprises. Small websites and tools often start from around HK$15,000, and I am happy to suggest a smaller first phase to fit your budget. Discounted rates are available for churches and registered charities.',
      'zh-hant': '視乎項目範圍。大部分項目會在免費諮詢後提供固定報價，不會有意外收費。小型網站及工具一般由約 HK$15,000 起，我亦樂意建議較小的第一階段以配合預算。教會及註冊慈善機構可享優惠價。',
    },
  },
  {
    q: { en: 'How long will it take?', 'zh-hant': '需要多長時間？' },
    a: {
      en: 'A landing page or simple tool can take 1–2 weeks; a typical web or mobile app MVP takes 4–10 weeks. You will get a timeline with milestones in the proposal.',
      'zh-hant': '單頁網站或簡單工具約需 1–2 星期；一般網頁或手機應用 MVP 約需 4–10 星期。建議書會列明時間表及里程碑。',
    },
  },
  {
    q: { en: 'Who owns the code?', 'zh-hant': '程式碼屬於誰？' },
    a: {
      en: 'You do. Once the project is paid, the source code, domain, hosting and all accounts are yours. Everything is documented so another developer could pick it up.',
      'zh-hant': '屬於您。項目付款後，原始碼、網域、託管及所有帳戶均歸您所有，並附有文件，其他開發人員亦可接手。',
    },
  },
  {
    q: { en: 'Do you offer support after launch?', 'zh-hant': '上線後有支援嗎？' },
    a: {
      en: 'Yes. Every project includes a free bug-fix period after launch. After that you can choose a monthly care plan or simply contact me when you need changes.',
      'zh-hant': '有。每個項目上線後均包括免費錯誤修正期，之後可選擇每月維護計劃，或在需要修改時再聯絡我。',
    },
  },
  {
    q: { en: 'I am not technical. Is that a problem?', 'zh-hant': '我不懂技術，會有問題嗎？' },
    a: {
      en: 'Not at all. I explain things in plain language, in English or Cantonese, and focus on what matters for your users and your budget.',
      'zh-hant': '完全沒有問題。我會用淺白的英文或廣東話解釋，專注於對您的用戶及預算重要的事情。',
    },
  },
  {
    q: { en: 'Do you work with clients outside Hong Kong?', 'zh-hant': '你會與香港以外的客戶合作嗎？' },
    a: {
      en: 'Yes. I work remotely with clients anywhere, using video calls, shared documents and live preview links.',
      'zh-hant': '會。我透過視像會議、共享文件及即時預覽連結，與世界各地的客戶遙距合作。',
    },
  },
];
