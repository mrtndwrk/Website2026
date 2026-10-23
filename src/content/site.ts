// All site copy lives here. Sources: the previous site, the CV bullets in the
// old ExperienceTimeline, and the owner's answers. Nothing here is invented.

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
      "Led the design of a cross-platform B2B SaaS mobile app (iOS/Android), defining the core architecture and interaction patterns from scratch.",
      "Achieved an 80% reduction in customer support tickets by identifying pain points and optimizing the UX, significantly lowering operational costs.",
      "Designed a feature rich web configurator for the carpentry/joinery industry, enabling 95% of users to draft and configure products without prior onboarding.",
      "Orchestrated the full product design lifecycle, from initial stakeholder discovery and user research to high-fidelity prototyping and final developer handover.",
      "Mentored and upskilled a junior designer, conducting design reviews and fostering a culture of best practices and accessibility awareness.",
      "Facilitated cross-functional collaboration between Product Owners, Developers, and Stakeholders to translate complex (technical) requirements into intuitive user interfaces.",
    ],
  },
  {
    title: "UX/UI Designer & Frontend Developer",
    organization: "EBCONT Communication GmbH",
    logo: "ebcont",
    period: "10/2024 – 01/2025",
    bullets: [
      "Created a low-fidelity component library from scratch in Figma to streamline design workflows",
      "Expanded and maintained a scalable design system in Figma for consistency across products",
      "Ensured accessibility and usability by applying WCAG guidelines and UX best practices",
      "Designed wireframes for a large-scale project replacing an outdated tool",
      "Developed high-fidelity screen designs and interactive prototypes for B2B Web Application",
      "Led the redesign of an existing tool, implementing it with HTML, CSS, and JavaScript, and deploying it on our server",
    ],
  },
  {
    title: "UX Architect & Frontend Developer",
    organization: "Erste Digital GmbH",
    logo: "erste-digital",
    period: "09/2023 – 08/2024",
    bullets: [
      "Improved a major internal tool by developing new features and enhancements in Angular",
      "Built reusable HTML/SASS components based on our Sketch design system",
      "Planned and facilitated research workshops to gather user insights",
      "Designed wireframes and high-fidelity screen designs for B2B applications",
      "Expanded and maintained our design system for consistency across applications",
      "Conducted usability testing to validate design decisions and improve user experience",
    ],
  },
  {
    title: "Customer Support Engineer",
    organization: "New Work SE",
    logo: "new-work",
    period: "11/2022 – 08/2023",
    bullets: [
      "Designed and Developed templates using HTML, CSS, and PHP for B2B SAAS clients",
      "Resolved diverse technical issues faced by customers with efficient problem-solving",
      "Optimized and streamlined the customer support workflow for better efficiency",
      "Increased customer satisfaction through high-quality support and effective issue resolution",
    ],
  },
] as const;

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
