export const COMPANY_INFO = {
  name: "Build With Vision Software Solutions",
  shortName: "Build With Vision",
  tagline: "Dream. Build. Grow.",
  brandBanner: "BUILD WITH VISION — DREAM. BUILD. GROW.",
  businessType: "Software Development & Digital Solutions",
  email: "buildwithvision1913@gmail.com",
  phoneDisplay: "+91-7218477539",
  whatsappNumber: "917218477539",
  location: "India (Serving Clients Worldwide)",
  logoPath: "/images/logo.jpg",
  socials: [
    {
      name: "Instagram",
      href: "https://www.instagram.com/buildwithvision1913/",
      handle: "@buildwithvision1913",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61598466561553",
      handle: "Build With Vision",
    },
    {
      name: "LinkedIn",
      href: "https://linkedin.com",
      handle: "Build With Vision Software Solutions",
    },
  ],
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
] as const;

export interface HighlightItem {
  badge: string;
  title: string;
  subtitle: string;
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    badge: "Architecture",
    title: "Modern Full-Stack",
    subtitle: "Built with Next.js, TypeScript & scalable cloud foundations",
  },
  {
    badge: "Design",
    title: "Mobile-First UI/UX",
    subtitle: "Responsive interfaces crafted for every screen size",
  },
  {
    badge: "Performance",
    title: "SEO & Speed Ready",
    subtitle: "Optimized Core Web Vitals and search visibility",
  },
  {
    badge: "Partnership",
    title: "End-to-End Support",
    subtitle: "From initial discovery through launch and ongoing care",
  },
];

export const ABOUT_CONTENT = {
  heading: "We Build With Purpose. We Create With Vision.",
  description:
    "Build With Vision Software Solutions is focused on transforming ideas into meaningful digital experiences. We combine creativity, technology and innovation to develop reliable digital solutions that help businesses move forward.",
  mission:
    "To empower startups, SMBs, hospitality brands, educators, and global entrepreneurs with dependable, thoughtfully engineered websites, web applications, and custom software that accelerate measurable growth.",
  vision:
    "To be a trusted digital engineering partner known for turning ambitious ideas into intuitive, future-ready software solutions across India and around the world.",
  values: [
    {
      title: "Innovation",
      description:
        "Embracing modern frameworks, clean architectures, and creative problem-solving in every build.",
    },
    {
      title: "Quality",
      description:
        "Writing maintainable, tested, and performance-optimized code that stands the test of time.",
    },
    {
      title: "Transparency",
      description:
        "Clear communication, honest timelines, and full visibility at every milestone.",
    },
    {
      title: "Customer Satisfaction",
      description:
        "Measuring our success by how effectively our software solves real problems for your users.",
    },
    {
      title: "Continuous Improvement",
      description:
        "Constantly refining our craft, security practices, and user experience standards.",
    },
  ],
} as const;

export interface ServiceItem {
  id: string;
  title: string;
  iconName:
    | "Globe"
    | "AppWindow"
    | "Cpu"
    | "Palette"
    | "ShoppingBag"
    | "Cloud";
  description: string;
  features: string[];
  accent: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "website-development",
    title: "Website Development",
    iconName: "Globe",
    description:
      "Fast, SEO-friendly, and visually compelling websites tailored to convert visitors into loyal customers.",
    features: [
      "Business websites",
      "Portfolio websites",
      "Restaurant and hotel websites",
      "Landing pages",
    ],
    accent: "from-blue-500 to-cyan-400",
  },
  {
    id: "web-application-development",
    title: "Web Application Development",
    iconName: "AppWindow",
    description:
      "Interactive, secure, and scalable browser-based applications engineered for daily operations.",
    features: [
      "Custom web applications",
      "Admin dashboards",
      "Business management systems",
    ],
    accent: "from-indigo-500 to-blue-400",
  },
  {
    id: "software-development",
    title: "Software Development",
    iconName: "Cpu",
    description:
      "Bespoke software systems designed to streamline workflows, reduce manual work, and scale with you.",
    features: [
      "Custom software solutions",
      "Business automation",
      "Management systems",
    ],
    accent: "from-purple-500 to-indigo-400",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    iconName: "Palette",
    description:
      "Human-centered digital interfaces that balance aesthetic polish with effortless usability.",
    features: [
      "Modern interfaces",
      "Responsive designs",
      "User-friendly experiences",
    ],
    accent: "from-fuchsia-500 to-purple-400",
  },
  {
    id: "ecommerce-development",
    title: "E-commerce Development",
    iconName: "ShoppingBag",
    description:
      "High-converting online storefronts built for smooth browsing, inventory control, and secure checkout.",
    features: [
      "Online stores",
      "Product management",
      "Shopping cart and checkout",
    ],
    accent: "from-cyan-500 to-teal-400",
  },
  {
    id: "saas-development",
    title: "SaaS Development",
    iconName: "Cloud",
    description:
      "Multi-tenant cloud platforms engineered from MVP to scale with subscription and role management.",
    features: [
      "SaaS platforms",
      "Subscription-based applications",
      "Cloud-based solutions",
    ],
    accent: "from-blue-600 to-violet-500",
  },
];

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  isSample: boolean;
  shortDescription: string;
  fullDescription: string;
  image: string;
  techStack: string[];
  highlights: string[];
}

/**
 * PORTFOLIO PROJECTS
 * To add a new project later, simply append a new object to this array
 * and place its screenshot in `public/images/projects/`.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: "dineflow-hospitality",
    name: "DineFlow — Restaurant & Hotel Suite",
    category: "Hospitality & Web App",
    isSample: true,
    shortDescription:
      "A modern digital dining & table reservation platform with QR menu ordering and kitchen order tracking.",
    fullDescription:
      "Sample showcase demonstrating how Build With Vision crafts tailored digital experiences for restaurants and boutique hotels—combining an inviting brand storefront, real-time table booking, and an intuitive staff dashboard.",
    image: "/images/projects/dineflow.svg",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    highlights: [
      "Interactive digital menu with instant category filtering",
      "Mobile-first table reservation & inquiry flow",
      "Admin dashboard for menu & booking management",
    ],
  },
  {
    id: "edupulse-campus",
    name: "EduPulse — Academic Management Portal",
    category: "EdTech & Management System",
    isSample: true,
    shortDescription:
      "Unified student, faculty, and course management web application for schools and coaching institutes.",
    fullDescription:
      "Sample showcase illustrating a role-based educational management system built for clarity and speed—enabling attendance tracking, fee status overview, and announcements in one place.",
    image: "/images/projects/edupulse.svg",
    techStack: ["React", "Next.js", "Node.js", "Tailwind CSS"],
    highlights: [
      "Dedicated portals for admins, teachers, and students",
      "Automated attendance and schedule summaries",
      "Clean, accessible UI optimized for low-bandwidth devices",
    ],
  },
  {
    id: "velox-commerce",
    name: "VeloxCart — Modern E-Commerce Storefront",
    category: "E-Commerce Platform",
    isSample: true,
    shortDescription:
      "High-speed online retail storefront with smart product filtering, persistent cart, and streamlined checkout.",
    fullDescription:
      "Sample showcase highlighting our e-commerce engineering capabilities—featuring instant product search, variant selection, inventory-aware cart management, and conversion-focused checkout UX.",
    image: "/images/projects/veloxcart.svg",
    techStack: ["Next.js", "TypeScript", "Stripe", "Tailwind CSS"],
    highlights: [
      "Sub-second page transitions & SEO-structured product pages",
      "Dynamic cart drawer with quantity & coupon support",
      "Merchant inventory and order status dashboard",
    ],
  },
  {
    id: "metricsgrid-saas",
    name: "MetricsGrid — B2B SaaS Analytics Hub",
    category: "SaaS & Cloud Platform",
    isSample: true,
    shortDescription:
      "Multi-tenant SaaS workspace for startups to monitor KPIs, team workflows, and subscription billing.",
    fullDescription:
      "Sample showcase of a cloud-native SaaS product architecture—complete with workspace isolation, subscription tiers, interactive charts, and automated team onboarding.",
    image: "/images/projects/metricsgrid.svg",
    techStack: ["Next.js", "TypeScript", "Framer Motion", "Cloud API"],
    highlights: [
      "Role-based access control & multi-tenant workspace model",
      "Interactive KPI cards & real-time status indicators",
      "Subscription tier & usage quota management",
    ],
  },
];

export interface WhyChooseItem {
  title: string;
  description: string;
  iconName:
    | "Sparkles"
    | "Sliders"
    | "Smartphone"
    | "ShieldCheck"
    | "Users"
    | "Headphones";
}

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    title: "Modern Technology",
    description:
      "We build with proven, modern stacks like Next.js, React, TypeScript, and cloud-ready backends for lasting speed and reliability.",
    iconName: "Sparkles",
  },
  {
    title: "Customized Solutions",
    description:
      "No cookie-cutter templates. Every interface, workflow, and database schema is tailored to your exact business goals.",
    iconName: "Sliders",
  },
  {
    title: "Responsive Design",
    description:
      "Pixel-perfect experiences across smartphones, tablets, laptops, and large desktop monitors with mobile-first discipline.",
    iconName: "Smartphone",
  },
  {
    title: "Quality Development",
    description:
      "Clean, modular codebases with thorough validation, accessibility, and SEO best practices baked in from day one.",
    iconName: "ShieldCheck",
  },
  {
    title: "Client-Focused Approach",
    description:
      "We listen first, explain technical choices in plain language, and keep you involved through every sprint.",
    iconName: "Users",
  },
  {
    title: "Ongoing Support",
    description:
      "Launch is just the beginning. We provide maintenance, updates, performance monitoring, and feature evolution.",
    iconName: "Headphones",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Understanding Your Idea",
    description:
      "We dive deep into your vision, target audience, business challenges, and success metrics.",
  },
  {
    step: "02",
    title: "Planning and Strategy",
    description:
      "We define the technical architecture, feature roadmap, milestones, and optimal tech stack.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    description:
      "We craft clean wireframes and modern, responsive interfaces focused on clarity and conversion.",
  },
  {
    step: "04",
    title: "Development",
    description:
      "Our engineers build your website, web app, or software using modular, scalable code.",
  },
  {
    step: "05",
    title: "Testing and Quality Assurance",
    description:
      "We rigorously test across devices, browsers, forms, and edge cases to ensure zero surprises.",
  },
  {
    step: "06",
    title: "Deployment and Support",
    description:
      "We launch smoothly to production, configure SEO & analytics, and provide ongoing support.",
  },
];

export const SERVICE_OPTIONS = [
  "Website Development",
  "Web Application Development",
  "Software Development",
  "UI/UX Design",
  "E-commerce Development",
  "SaaS Development",
  "Other / Consultation",
] as const;

export const BUDGET_OPTIONS = [
  "Under ₹25,000 / $300",
  "₹25,000 – ₹75,000 / $300 – $900",
  "₹75,000 – ₹2,00,000 / $900 – $2,400",
  "₹2,00,000+ / $2,400+",
  "Not Sure Yet (Need Estimate)",
] as const;
