export const profile = {
  name: "Syed Muhammad",
  role: "Developer & digital problem solver",
  location: "Lahore, Pakistan",
  intro:
    "I build thoughtful digital experiences where clear design meets purposeful engineering.",
  linkedin: "https://www.linkedin.com/in/syed-muhammad-in/",
  github: "https://github.com/MadExecutor/",
  gmail:"syedmuhammad.working@gmail.com",
};

export type ProjectTechnologyGroup = {
  label: string;
  items: string[];
};

export type Project = {
  number: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  stack: string[];
  visual: string;
  status: string;
  url?: string;
  github?: string;
  overview: string;
  problem: string;
  role: string;
  technologies: ProjectTechnologyGroup[];
  features: string[];
  outcomes: string[];
};

export const projects: Project[] = [
  {
    number: "01",
    name: "Daddlez AI",
    slug: "daddlez-ai",
    category: "AI marketplace · Academic project",
    description:
      "A frontend marketplace concept for discovering AI tools, browsing information, and submitting new tools.",
    stack: ["HTML", "CSS", "JavaScript", "AOS", "Spline"],
    visual: "project-visual--daddlez",
    status: "Frontend prototype",
    url: "https://daddlez.vercel.app/",
    github: "https://github.com/MadExecutor/Daddlez",
    overview:
      "Daddlez is an academic AI marketplace interface that presents AI discovery, tool comparison, documentation, and tool submission as a connected user experience.",
    problem:
      "People searching for AI tools may struggle to compare options and understand where a tool fits into their workflow. Daddlez explores a clearer discovery and presentation experience.",
    role:
      "Built within an academic team. My verified contribution to the public repository is the frontend implementation of the static marketplace interface, including navigation, discovery pages, responsive styling, animation, and 3D presentation.",
    technologies: [
      { label: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { label: "Integrations", items: ["AOS", "Font Awesome", "Spline viewer"] },
      { label: "Deployment", items: ["Vercel"] },
      { label: "Tools", items: ["Git", "GitHub"] },
    ],
    features: [
      "AI tool discovery and browsing interface",
      "Tool comparison page",
      "Documentation and getting-started pages",
      "Tool submission concept",
      "Responsive animated navigation",
    ],
    outcomes: [
      "Delivered a working static frontend prototype.",
      "Built a consistent multi-page presentation for the marketplace concept.",
      "Used reusable visual elements for navigation and calls to action.",
      "Deployed the interface as a live web prototype.",
    ],
  },
  {
    number: "02",
    name: "Messters",
    slug: "messters",
    category: "Creative commerce · Collaborative project",
    description:
      "A live handmade marketplace for artists, makers, craft buyers, and made-to-order products.",
    stack: ["PHP", "HTML", "CSS", "JavaScript"],
    visual: "project-visual--messters",
    status: "Deployed and working",
    url: "https://messters.com/",
    overview:
      "Messters is a handmade products marketplace that presents maker profiles, product categories, popular listings, and made-to-order craft experiences.",
    problem:
      "Independent makers need a discoverable place to present handmade work while customers need category browsing and enough product context to connect with sellers.",
    role:
      "Contributed as part of a collaborative frontend and product team. Source-level verification of the public repository is pending, so this case study describes the frontend contribution scope rather than claiming ownership of the full platform.",
    technologies: [
      { label: "Frontend", items: ["HTML", "CSS", "JavaScript"] },
      { label: "Web platform", items: ["PHP pages"] },
      { label: "Product areas", items: ["Responsive marketplace UI", "Category browsing"] },
      { label: "Tools", items: ["Git", "GitHub"] },
    ],
    features: [
      "Category-based handmade product discovery",
      "Popular product listings",
      "Maker-focused storefront presentation",
      "Product detail and shopping routes",
      "Account and saved-product interface",
    ],
    outcomes: [
      "Participated in building a publicly deployed marketplace interface.",
      "Delivered a marketplace experience focused on discovery and maker presentation.",
      "Implemented user-facing browsing flows within a collaborative project.",
    ],
  },
  {
    number: "03",
    name: "Backtrack",
    slug: "backtrack",
    category: "Lost & found platform",
    description: "A live lost-and-found web interface for organizing item reports and recovery activity.",
    stack: ["React-style SPA", "Vite", "JavaScript"],
    visual: "project-visual--auth",
    status: "Live project",
    url: "https://back-track-web-app.vercel.app/",
    overview:
      "Backtrack is a lost-and-found web application that presents a focused reporting and item-management experience for users trying to recover or report belongings.",
    problem:
      "Lost-item reporting needs a clear interface for organizing item details and making recoverable information easy to review.",
    role:
      "Development role and source repository still need verification. The portfolio describes the application from the live interface and does not claim features or backend ownership beyond visible behavior.",
    technologies: [
      { label: "Frontend", items: ["JavaScript", "SPA interface"] },
      { label: "Build tools", items: ["Vite"] },
      { label: "Design", items: ["Responsive CSS"] },
      { label: "Deployment", items: ["Vercel"] },
    ],
    features: [
      "Lost-and-found application interface",
      "Item reporting experience",
      "Structured web-based workflows",
      "Responsive presentation",
    ],
    outcomes: [
      "Delivered a publicly accessible lost-and-found web interface.",
      "Provided an organized platform for presenting item recovery workflows.",
    ],
  },
  {
    number: "04",
    name: "FoodDash",
    slug: "fooddash",
    category: "Food ordering UI",
    description: "A responsive food ordering interface with menu browsing and ordering routes.",
    stack: ["Bootstrap", "HTML", "CSS", "JavaScript"],
    visual: "project-visual--weather",
    status: "Live project",
    url: "https://executors-portfolio.netlify.app/",
    overview:
      "FoodDash is a responsive food ordering interface for presenting dishes, browsing a menu, and continuing toward ordering actions.",
    problem:
      "Customers need an approachable interface for discovering dishes, checking menu options, and starting an order without a complex experience.",
    role:
      "Built the project interface and user-facing ordering presentation. Public source verification is pending, so payment, backend ordering, and delivery fulfillment are not represented as implemented features.",
    technologies: [
      { label: "Frontend", items: ["HTML", "CSS", "JavaScript", "Bootstrap"] },
      { label: "Interface", items: ["Responsive components", "Menu routes"] },
      { label: "Deployment", items: ["Netlify"] },
      { label: "Tools", items: ["Git", "GitHub"] },
    ],
    features: [
      "Food and delivery landing page",
      "Featured dish presentation",
      "Regular menu browsing",
      "Menu and shopping routes",
      "Responsive restaurant-style interface",
    ],
    outcomes: [
      "Delivered a publicly accessible food ordering interface.",
      "Built responsive menu and dish discovery experiences.",
      "Created clear entry points for menu and shopping views.",
    ],
  },
  {
    number: "05",
    name: "MatSeek",
    slug: "matseek",
    category: "Material finder",
    description: "A Python application for filtering, comparing, and visualizing engineering materials.",
    stack: ["Python", "Streamlit", "Pandas", "SQLite", "Plotly"],
    visual: "project-visual--shop",
    status: "Selected work",
    github: "https://github.com/MadExecutor/Smart-Material-Finder",
    overview:
      "MatSeek is a data-backed engineering materials workspace for searching a SQLite library, applying property constraints, comparing candidates, and exploring Ashby-style charts.",
    problem:
      "Students and early-stage designers need a fast way to compare material properties without relying on disconnected tables or difficult-to-read spreadsheets.",
    role:
      "Contributed to a Python university project team. The public repository documents the team's shared implementation; the team footer identifies Sameen Fatima as project lead, while individual source ownership is not separately attributable.",
    technologies: [
      { label: "Application", items: ["Python", "Streamlit"] },
      { label: "Data", items: ["Pandas", "SQLite"] },
      { label: "Visualization", items: ["Plotly", "Matplotlib"] },
      { label: "Testing", items: ["Pytest"] },
    ],
    features: [
      "Searchable and filterable material database",
      "Constraint screening by density, strength, stiffness, cost, and category",
      "Side-by-side material comparison",
      "Interactive Ashby-style property plots",
      "SQLite add, edit, delete, and CSV export workflows",
    ],
    outcomes: [
      "Built a complete Streamlit application with local data persistence.",
      "Added reusable filtering and validation logic for material selection.",
      "Delivered interactive Plotly visualizations and responsive workflows.",
      "Added automated Pytest coverage for core project logic.",
    ],
  },
];

export const capabilities = [
  {
    title: "Frontend",
    items: ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Responsive UI"],
  },
  {
    title: "Backend & data",
    items: ["Node.js", "Express", "REST APIs", "PHP", "MySQL", "MongoDB"],
  },
  {
    title: "Tools & design",
    items: ["Git & GitHub", "Figma", "Canva", "XAMPP", "VS Code"],
  },
  {
    title: "Exploring",
    items: ["AI integration", "Cybersecurity", "WebSockets", "3D web"],
  },
];

export const timeline = [
  {
    period: "Present",
    title: "BS Computer Science",
    place: "University of Education, Lahore",
    detail: "Continuing my computer science studies.",
  },
  {
    period: "Completed",
    title: "Associate Degree in Computer Science",
    place: "Superior University",
    detail: "Built my academic foundation in computing and software development.",
  },
  {
    period: "Experience",
    title: "Technology internship",
    place: "NETSOL Technologies",
    detail: "Gained exposure to a professional technology environment.",
  },
  {
    period: "Training",
    title: "Web development learning",
    place: "Arfa Karim Technology Incubator & Corvit, Lahore",
    detail: "Expanded practical skills through focused technical training.",
  },
  {
    period: "Collaborations",
    title: "Web development learning",
    place: "Messters - Marketplace for Handmade Products",
    detail: "Enhanced Collaborations, Decision making and Teamwork.",
  },
 {
  period: "Projects",
  title: "Software & Web Development",
  place: "Academic, Personal & Collaborative Projects",
  detail: "Applied technical knowledge, problem-solving, frontend and backend development, UI/UX design."
}
];
