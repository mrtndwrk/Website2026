// All site copy lives here. Sources: the previous site, the owner's CV, and the
// owner's answers. Nothing here is invented.

export const LINKEDIN_URL = "https://www.linkedin.com/in/martin-dworak/";
export const LIFE_COACH_URL = "https://karolinapuskas.at";
export const CASE_STUDY_PATH = "/work/life-coach/";

export type Access = "public" | "nda";

export interface Project {
  id: string;
  title: string;
  tag: string;
  summary: string;
  access: Access;
  shape?: "cookie6" | "clover" | "sunny";
}

export const projects: Project[] = [
  {
    id: "life-coach",
    title: "A calm, safe website for a life coach",
    tag: "B2C website",
    summary:
      "Information architecture, wireframes and a responsive build in Elementor, so the client can edit every page herself. WCAG AAA compliant.",
    access: "public",
  },
  {
    id: "erp-app",
    title: "ERP mobile app",
    tag: "B2B SaaS",
    summary:
      "Cross-platform B2B app for iOS and Android. Architecture and interaction patterns from scratch.",
    access: "nda",
    shape: "cookie6",
  },
  {
    id: "article-configurator",
    title: "Article configurator",
    tag: "B2B SaaS",
    summary:
      "A feature-rich web configurator for joinery that 95% of users operate without onboarding.",
    access: "nda",
    shape: "clover",
  },
  {
    id: "production-cockpit",
    title: "Production cockpit",
    tag: "B2B SaaS",
    summary:
      "Digital transformation of traditional joinery production lines, with IoT integration.",
    access: "nda",
    shape: "sunny",
  },
];

export const testimonials = [
  {
    quote:
      "Martin transformed our legacy app into a cohesive, responsive experience that has significantly increased user satisfaction and delight.",
    role: "Design Manager",
  },
  {
    quote:
      "By simplifying our most complex workflows, the new interface reduced support tickets by 80%, allowing our team to focus on growth rather than troubleshooting.",
    role: "Product Manager",
  },
  {
    quote:
      "The product configurator Martin designed is so intuitive that 95% of our users now complete complex setups independently, completely removing the need for manual onboarding.",
    role: "Product Owner",
  },
];

export const processSteps = [
  { title: "Deconstruct", description: "Research & auditing the complex problem", icon: "search" },
  { title: "Structure", description: "Information Architecture & User Flows", icon: "account_tree" },
  { title: "Sketching", description: "Wireframing & Ideation", icon: "draw" },
  { title: "Refine", description: "UI Design & Prototyping", icon: "palette" },
  { title: "Verify", description: "Accessibility testing & Usability validation", icon: "task_alt" },
] as const;

export const experience = [
  {
    title: "UX/UI Designer",
    organization: "CAD+T GmbH",
    logo: "cadt",
    period: "Since 04/2025",
    bullets: [
      "Planned and hosted design, requirement-engineering, and discovery workshops with clients and internal stakeholders, aligning product vision and translating insights into actionable design requirements.",
      "Built an AI-powered pipeline that automatically converts incoming prototype requests into interactive, high-fidelity prototypes, cutting prototype turnaround time by 50%.",
      "Integrated AI tools throughout the design and development process, from AI-assisted user research and prototyping to vibe coding for rapid technical validation of ideas.",
      "Built the Design System for a complex B2B desktop app from the ground up, with components and tokens that kept the whole product suite visually consistent.",
      "Led the design of a cross-platform B2B SaaS mobile app (iOS/Android), defining the core architecture and interaction patterns from scratch.",
      "Cut customer support tickets by 80% by tracking down UX pain points and fixing them.",
      "Designed a feature-rich web configurator for the carpentry/joinery industry, enabling 95% of users to draft and configure products without prior onboarding.",
      "Mentored a junior designer through regular design reviews, and used those sessions to push accessibility and design-system practices across the team.",
    ],
  },
  {
    title: "UX/UI Designer & Frontend Developer",
    organization: "EBCONT Communication GmbH",
    logo: "ebcont",
    period: "10/2024 – 01/2025",
    bullets: [
      "Built a low-fidelity component library from scratch in Figma.",
      "Expanded and maintained a scalable design system in Figma for consistency across products.",
      "Audited existing screens against WCAG guidelines and fixed what didn't pass.",
      "Designed wireframes for a large-scale project to replace an outdated internal tool.",
      "Developed high-fidelity screen designs and interactive prototypes for a B2B web application.",
      "Led the redesign and front-end implementation of an internal auditing tool (HTML, CSS, JavaScript), deploying it to production.",
    ],
  },
  {
    title: "UX Architect & Frontend Developer",
    organization: "Erste Digital GmbH",
    logo: "erste-digital",
    period: "09/2023 – 08/2024",
    bullets: [
      "Extended a major internal Angular application with new features.",
      "Built reusable HTML/SASS components based on our Sketch design system.",
      "Planned research workshops to gather user insights.",
      "Designed wireframes and high-fidelity screen designs for B2B applications.",
      "Kept our design system current as new applications came online.",
      "Ran usability tests to validate design decisions before they shipped.",
    ],
  },
  {
    title: "Customer Support Engineer",
    organization: "New Work SE",
    logo: "new-work",
    period: "11/2022 – 08/2023",
    bullets: [
      "Designed and developed templates using HTML, CSS, and PHP for B2B SaaS clients.",
      "Diagnosed and resolved technical issues for B2B SaaS clients, cutting resolution times.",
    ],
  },
] as const;

// "Additional Experience" from the CV.
export const additionalExperience = [
  { title: "IT Administrator", organization: "Heiss & Süss GmbH", period: "08/2022 – 10/2022" },
  { title: "Sales Worker", organization: "BILLA AG", period: "09/2020 – 07/2022" },
  { title: "Service Consultant", organization: "Oberbank AG", period: "06/2019 – 09/2020" },
  { title: "Shop Consultant (Business & Private)", organization: "Fairconnect GmbH", period: "02/2019 – 05/2019" },
  { title: "Shop Consultant (Business & Private)", organization: "A1 Telekom Austria AG", period: "09/2017 – 10/2018" },
  { title: "Apprenticeship Salesman (Telecommunication)", organization: "A1 Telekom Austria AG", period: "09/2014 – 08/2017" },
];

export const lifeCoachCaseStudy = [
  {
    title: "Crafting a Digital Safe Space",
    body: "The core challenge of this project was to translate the delicate, human-centric nature of life coaching into a digital environment. The goal was to build a platform for a life and social coach that felt less like a clinical directory and more like a warm invitation. Every design choice centered on creating a personal connection, ensuring that potential clients felt heard and supported from their very first click. By balancing approachable aesthetics with clear pathways for information, the site serves as both an educational resource about the coaching process and a seamless gateway for those ready to seek support.",
  },
  {
    title: "Mapping the User Journey",
    body: "Great design begins with a shared vision. Working closely with Karolina, the process started by distilling her extensive content and core values into a logical information architecture. We prioritized the user’s mental state, asking: What does someone in need of guidance look for first? Together, we mapped out a structure that answered fundamental questions - explaining the role of a coach and the specifics of her services - before moving into the wireframing phase. This collaborative blueprint ensured that the final layout was not only beautiful but also intuitive, placing essential information and contact options exactly where a user would naturally expect to find them.",
  },
  {
    title: "Empowerment Through Design",
    body: "The final phase saw the transition from low-fidelity wireframes to a fully responsive, polished product. To ensure the website could grow alongside Karolina’s practice, I built the site using Elementor. This choice was strategic: it provided the high-end, custom visual feel required for a professional brand while granting the client total autonomy. By delivering a system that is easy to update and maintain, the project achieved a dual success - a sophisticated entry point for new clients and a flexible tool that empowers the business owner to manage her own digital presence without technical barriers.",
  },
];

// From the TOOLS and SKILLS sections of the CV.
export const tools = [
  { name: "Figma", uses: ["Design", "Prototyping", "Design System", "Wireframing"] },
  { name: "Claude", uses: ["Research", "Code", "Design", "Agentic Work"] },
  { name: "Jira/Confluence", uses: ["Documentation", "Project Management"] },
  { name: "Miro", uses: ["Collaboration", "Sketching"] },
];

export const developmentSkills = ["HTML", "CSS", "SASS", "JavaScript", "TypeScript", "Git"];
