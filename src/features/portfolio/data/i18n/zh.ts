/**
 * Simplified Chinese overrides for portfolio content.
 *
 * Only translatable text lives here. Links, dates, icons and ordering stay in
 * the English data files, so each override is keyed by the item's id and
 * merged over the English source in `../localized.ts`. Anything missing here
 * falls back to English, so adding a new English item never breaks the page.
 *
 * Proper nouns (people, institutions, products, paper titles, certificate
 * names) and technology tags are intentionally left in English, which is the
 * convention on Chinese technical resumes.
 */

import type { Award } from "../../types/awards"
import type { Certification } from "../../types/certifications"
import type { Education } from "../../types/education"
import type { Experience, ExperiencePosition } from "../../types/experiences"
import type { Project } from "../../types/projects"
import type { Testimonial } from "../../types/testimonials"
import type { User } from "../../types/user"
import type { ResearchPaper } from "../research"

export type UserOverride = Partial<
  Pick<
    User,
    "bio" | "flipSentences" | "address" | "jobTitle" | "about" | "pronouns"
  >
> & { jobs?: Partial<User["jobs"][number]>[] }

export type ExperienceOverride = Partial<
  Pick<Experience, "companyName" | "location">
> & {
  positions?: Record<
    string,
    Partial<
      Pick<
        ExperiencePosition,
        "title" | "employmentType" | "description" | "skills"
      >
    >
  >
}

export const USER_ZH: UserOverride = {
  bio: "AI 研究员与工程师，正在寻找 AI 工程师职位。",
  flipSentences: [
    "医学影像与智能体系统方向的 AI 研究员。",
    "正在寻找 AI 工程师职位。",
    "FAST-NUCES 卡拉奇校区计算机科学专业学生。",
    "ACM Coder's Cup '26 AI 黑客松亚军。",
    "Google AI Seekho 2026 第一名。",
    "比起空谈计划，我更喜欢动手交付。",
  ],
  address: "巴基斯坦，卡拉奇",
  pronouns: "他",
  jobTitle: "AI 研究员 & AI 工程师",
  jobs: [{ title: "攻读学士学位" }],
  about: `- 我是 Sidhart Sami，一名 AI 研究员和工程师，目前在 FAST-NUCES 卡拉奇校区攻读计算机科学，专注于高性能软件与自主智能体（agentic）流水线。
- 研究兴趣：面向医学影像的弱监督学习与强化学习，以及智能体 AI。我关于 HCC 跨模态检测的论文已完成预印本，并已投稿至学术会议（会议名称在录用前暂不公开）。欢迎查看我的 [Google Scholar](https://scholar.google.com/citations?hl=en&user=YC6W2KEAAAAJ) 主页。
- **正在寻找 AI 工程师职位。**
- 热衷于应用机器学习与系统工程，喜欢把有野心的想法打磨成精致、可投入生产的软件。
- 获得 ACM Coder's Cup '26（FAST NUCES 卡拉奇校区）AI 黑客松亚军；凭借 [LumenPath](https://github.com/SidhartSami/lumenpath-indoor-ar-nav)（无需硬件的室内 AR 导航）在 1,200 多名报名者中获得 Google AI Seekho 2026 第一名；入选 NASCON'26 3MT 比赛（FAST-NUCES 伊斯兰堡校区）优秀名单。同时也是 [Burst](https://github.com/SidhartSami/Burst) 的作者。`,
}

export const EXPERIENCES_ZH: Record<string, ExperienceOverride> = {
  "fast-nuces": {
    location: "巴基斯坦，卡拉奇",
    positions: {
      sta: {
        title: "本科生助教",
        employmentType: "兼职",
        description: `在六门计算机科学核心课程中担任**本科生助教**，协助授课老师开展辅导课、实验评估、作业与考试评分，以及学期项目和 SRS（软件需求规格说明书）评审。

**协助课程：**
- **算法设计与分析** — 2026 年秋季 *(Sir Kamran Ali)*
- **软件工程** — 2026 年秋季 *(Ms. Muntaha)*
- **数据结构** — 2025 年秋季 *(Sir Basit Ali)*
- **离散结构** — 2025 年秋季 *(Dr. Nouman Durrani)*
- **数字逻辑设计** — 2025 年春季 *(Ms. Rabia Tabassum)*
- **伦理学** — 2025 年春季 *(Ms. Wajeeha Raheeq)*`,
      },
    },
  },
  "mission-meow": {
    location: "巴基斯坦，卡拉奇",
    positions: {
      "1": {
        title: "联合创始人",
        employmentType: "兼职",
        description:
          "一项由社区推动的公益行动，为卡拉奇各街区的流浪猫提供喂养和帮助。我负责组织周末投喂活动、管理志愿者，并运营项目的线上账号，提升公众对城市流浪动物福利的关注。",
      },
    },
  },
  "ml-toppers": {
    location: "巴基斯坦，卡拉奇",
    positions: {
      "1": {
        title: "机器学习导师",
        employmentType: "志愿服务",
        description:
          "在暑假期间联合发起了一个由学生主导的免费机器学习学习项目。通过同伴互助式学习，并借助 Google Classroom 布置结构化作业，教授高级 Python、NumPy、Pandas 和 Scikit-learn。",
      },
    },
  },
}

export const PROJECTS_ZH: Record<
  string,
  Partial<Pick<Project, "title" | "badge" | "tagline" | "description">>
> = {
  lumenpath: {
    badge: "Google AI Seekho 2026 第一名",
    tagline: "为 GPS 无法覆盖的室内空间打造的 AR 导航",
    description:
      "一套基于网页的室内 AR 导航系统。只需在浏览器中为空间建图一次，即可通过叠加在摄像头画面上的 AR 箭头为访客指路。无需任何硬件，不需要 BLE 信标，也不需要二维码。使用 Next.js 16、React 19、TypeScript、Zustand、Supabase 以及原生浏览器 API（DeviceMotionEvent、DeviceOrientationEvent、getUserMedia、Web Speech API）构建。",
  },
  burst: {
    tagline: "多网卡带宽聚合下载管理器",
    description:
      "一款 Windows 下载管理器，可同时聚合多个网络接口（Wi-Fi、以太网、LTE），利用 HTTP Range 请求将下载任务拆分到各个接口上，一次性跑满所有可用带宽。后端基于 Python / FastAPI / aiohttp，负责多接口调度；React 前端实时显示每个接口的吞吐量。",
  },
}

export const RESEARCH_ZH: Record<
  string,
  Partial<
    Pick<
      ResearchPaper,
      | "title"
      | "badge"
      | "venue"
      | "supervisors"
      | "collaborators"
      | "description"
    >
  >
> = {
  "hcc-cross-modality": {
    venue: "已投稿至学术会议（录用前暂不公开会议名称）",
    collaborators: ["Dr. Shaheer U. Saeed（伦敦玛丽女王大学，曾任职于 UCL）"],
    description:
      "一套跨模态深度学习流水线，用于在术中 CT 上检测肝细胞癌（HCC）。这类肿瘤通常只在术前 MRI 上清晰可见。该方法结合领域自适应与 SPARS 强化学习，在没有像素级标注的情况下实现弱监督病灶定位。论文已完成预印本并投稿至学术会议（录用前暂不公开会议名称）。本研究与 Dr. Shaheer U. Saeed（伦敦玛丽女王大学，曾任职于 UCL）合作完成。",
  },
  "prostate-cancer-segmentation-fyp": {
    title: "弱监督前列腺 MRI 分割（本科毕业设计）",
    venue: "本科毕业论文与研究",
    supervisors: [
      "Dr. Anum Qureshi（校内导师，FAST-NUCES）",
      "Dr. Shaheer U. Saeed（校外导师，QMUL / UCL）",
    ],
    description:
      "一套用于前列腺癌 MRI 分割的弱监督强化学习系统，只使用扫描级标签，而不依赖放射科医生的人工标注。在 Competing for Pixels 框架的基础上，引入感知解剖结构与不确定性的奖励塑形，以改善在复杂移行带区域中的探索。由 Dr. Anum Qureshi（FAST-NUCES）和 Dr. Shaheer U. Saeed（QMUL / UCL）指导。",
  },
}

export const AWARDS_ZH: Record<
  string,
  Partial<Pick<Award, "prize" | "title" | "grade" | "description">>
> = {
  "acm-coders-cup-2026-ai-hackathon": {
    prize: "亚军",
    title: "ACM Coder's Cup '26 AI 黑客松",
    grade: "FAST NUCES 卡拉奇校区",
    description: `在 FAST NUCES 卡拉奇校区举办的 **ACM Coder's Cup '26** **AI 黑客松**中获得**亚军**，并因展现出的才能、创造性解决问题的能力和出色的执行力获颁**优秀奖（Award of Merit）**。与队友 **Muhammad Saim**、**Sahil Latif** 和 **Alyan Aly** 一起，在高压下进行了为期两天的高强度开发。

[在 LinkedIn 查看动态 →](https://www.linkedin.com/feed/update/urn:li:activity:7532067011619688449/)`,
  },
  "google-ai-seekho-2026": {
    prize: "第一名（50,000 巴基斯坦卢比）",
    title: "Google AI Seekho 2026 黑客松",
    grade: "全国性黑客松",
    description:
      "在由 GDG Kolachi × Ashrei Tech × GYB Commerce 于 NASTP 卡拉奇举办的 Google AI Seekho 2026 黑客松（2026 年 8 月 8–9 日）中，从 1,200 多名报名者中脱颖而出获得第一名，凭借 **LumenPath** 赢得 50,000 巴基斯坦卢比奖金。LumenPath 是一套基于网页的室内 AR 导航系统，无需任何硬件、BLE 信标或二维码即可运行。",
  },
  "nascon-2026-3mt": {
    prize: "优秀名单",
    title: "NASCON'26 3MT（三分钟论文演讲）",
    grade: "全国性比赛",
    description:
      "凭借关于**弱监督术中肿瘤定位**的研究，在 NASCON'26 伊斯兰堡站的 3MT（三分钟论文演讲）比赛中获得**优秀奖**。该比赛要求在三分钟内向非专业观众讲清自己的研究。",
  },
}

export const EDUCATION_ZH: Record<
  string,
  Partial<
    Pick<
      Education,
      "school" | "degree" | "fieldOfStudy" | "description" | "skills"
    >
  >
> = {
  "fast-nuces": {
    school: "FAST NUCES（巴基斯坦国立计算机与新兴科学大学）",
    degree: "理学学士",
    fieldOfStudy: "计算机科学",
    description: `- 目前在读计算机科学理学学士（2023 – 2027）。
- 核心课程包括数据结构与算法、面向对象编程、数据库系统、软件工程和机器学习。
- 学业成绩与荣誉：
  - 院长嘉许名单（Dean's List）— 2026 年秋季（GPA：3.63）`,
    skills: [
      "数据结构与算法（DSA）",
      "面向对象编程（OOP）",
      "数据库系统",
      "软件工程",
      "机器学习",
    ],
  },
}

/** Keyed by credential ID. */
export const CERTIFICATIONS_ZH: Record<
  string,
  Partial<Pick<Certification, "issuer">>
> = {
  M5XKLQ0U50SU: { issuer: "Google（通过 Coursera）" },
  DB7C5KNRFK35: { issuer: "IBM（通过 Coursera）" },
}

/** Keyed by author name. Quotes are translations of the English originals. */
export const TESTIMONIALS_ZH: Record<
  string,
  Partial<Pick<Testimonial, "authorTagline" | "quote">>
> = {
  "Dr. Hamda Khan": {
    authorTagline: "FAST NUCES 副教授",
    quote:
      "Sidhart 是我所教的微积分和多元微积分课程中最优秀的学生之一，分析能力出色，自律且思路清晰。他始终展现出很强的解决问题能力，对同学和老师都保持专业、尊重的态度。",
  },
  "Rafia Zafar": {
    authorTagline: "ESL/EFL 讲师 · 雅思讲师 · CEFR C2",
    quote:
      "我很高兴推荐 Sidhart Sami。他在 FAST-NUCES 伊斯兰堡校区计算机科学专业第一学期修读我的功能英语课程，是一名模范学生。整个学期中，Sidhart 一直展现出卓越的演讲能力，他的展示条理清晰、表达流畅，既体现了他对英语的掌握，也体现了他有效传达复杂想法的能力。他对学业的投入体现在持续的努力、认真的作业准备以及在课堂讨论中的积极参与。Sidhart 出色的沟通能力，加上勤奋的工作态度和专业的举止，使他能够成为任何团队或组织的宝贵财富。我毫无保留地推荐他继续深造或迎接新的职业机会。",
  },
  "Lubna Amir": {
    authorTagline: "FAST-NUCES 英语讲师 | 内容创作者 | 硕士研究生",
    quote:
      "我很荣幸曾在 FAST-NUCES 的英语沟通技能课程中教过 Sidhart。他始终对概念掌握扎实，表达清晰自信，并积极参与课堂讨论。他的书面和口头作业都体现出准确性、创造力和批判性思维。Sidhart 勤奋、谦逊、乐于学习，无论在学术还是职业环境中都将是一笔宝贵的财富。我强烈推荐他。",
  },
  "Muhammad Ajmal Khan": {
    authorTagline: "FAST-NUCES 伊斯兰堡校区讲师 | 历史学者与研究者",
    quote:
      "Sidhart Sami 曾是我“巴基斯坦意识形态与宪法”课程的学生。我发现他非常专注，对自己的职业发展很有抱负。在学习期间，他始终对新的想法和技能充满好奇。同时，他乐于接受批评，也愿意接受改变。他是一名学业扎实的学生。我非常欣赏他为追求学业卓越所付出的努力，祝愿他未来一切顺利。",
  },
}

/** Keyed by tech stack item key; brand names are left untranslated. */
export const TECH_STACK_TITLES_ZH: Record<string, string> = {
  llms: "大语言模型与智能体 AI",
  cv: "计算机视觉",
}
