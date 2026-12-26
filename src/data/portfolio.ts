export interface NavItem {
  label: string;
  href: string;
  index: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "HOME", href: "/", index: "00" },
  { label: "ABOUT", href: "/about", index: "01" },
  { label: "JOURNEY", href: "/journey", index: "02" },
  { label: "SKILLS", href: "/skills", index: "03" },
  { label: "PROJECTS", href: "/projects", index: "04" },
  { label: "CERTIFICATES", href: "/certificates", index: "05" },
  { label: "CONTACT", href: "/contact", index: "06" },
];

export interface JourneyMilestone {
  id: string;
  period: string;
  tag: string;
  title: string;
  description: string;
  visualLabel: string;
  accent: "red" | "white" | "dark";
}

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: "school-foundations",
    period: "FOUNDATION",
    tag: "EDUCATION",
    title: "School & Learning Curiosity",
    description:
      "Building core academic habits in Morocco while developing a strong curiosity for how computers, software, and digital systems work behind the screen.",
    visualLabel: "NOTEBOOK // EARLY CURIOSITY",
    accent: "white",
  },
  {
    id: "intro-programming",
    period: "STAGE 02",
    tag: "WEB BASICS",
    title: "Introduction to Programming",
    description:
      "Learning the building blocks of the web—structuring pages with HTML, shaping visual layouts with CSS, and adding interactivity with JavaScript.",
    visualLabel: "HTML / CSS / JS // FIRST LINES",
    accent: "red",
  },
  {
    id: "arduino-basics",
    period: "STAGE 03",
    tag: "HARDWARE",
    title: "Basic Arduino Exploration",
    description:
      "Experimenting with basic Arduino concepts, sensors, and simple circuits to understand how code can interact with the physical world.",
    visualLabel: "MICROCONTROLLER // PROTOTYPING",
    accent: "dark",
  },
  {
    id: "ai-assisted-dev",
    period: "STAGE 04",
    tag: "AI WORKFLOW",
    title: "AI-Assisted Development",
    description:
      "Exploring Artificial Intelligence as a creative and technical partner—using AI-assisted workflows to prototype faster, debug problems, and learn modern architectures.",
    visualLabel: "AI × HUMAN // CREATIVE LOOP",
    accent: "red",
  },
  {
    id: "personal-projects",
    period: "STAGE 05",
    tag: "DIGITAL BUILDS",
    title: "Personal Digital Projects",
    description:
      "Turning concepts into structured web projects like QAREEB and an educational video sharing platform concept for students and teachers.",
    visualLabel: "QAREEB & EDU PLATFORM",
    accent: "white",
  },
  {
    id: "environmental-tech",
    period: "STAGE 06",
    tag: "GREEN TECH",
    title: "Environmental Technology Projects",
    description:
      "Participating in student environmental technology work focused on smart water recycling and practical sustainability ideas.",
    visualLabel: "WATER RECYCLING // IMPACT",
    accent: "red",
  },
];

export interface SkillItem {
  name: string;
  category: "technical" | "personal";
  code: string;
  description: string;
}

export const TECHNICAL_SKILLS: SkillItem[] = [
  {
    name: "HTML",
    category: "technical",
    code: "T—01",
    description:
      "Semantic document structure, accessible landmarks, and clean markup foundations for web experiences.",
  },
  {
    name: "CSS",
    category: "technical",
    code: "T—02",
    description:
      "Editorial layouts, responsive grids, custom typography styling, clip-paths, and motion-ready stylesheets.",
  },
  {
    name: "JavaScript",
    category: "technical",
    code: "T—03",
    description:
      "Interactive DOM behavior, client-side logic, form validation, and dynamic web application flows.",
  },
  {
    name: "Arduino Basics",
    category: "technical",
    code: "T—04",
    description:
      "Introductory microcontroller logic and sensor-based prototyping for student hardware and environmental concepts.",
  },
  {
    name: "AI-Assisted Development",
    category: "technical",
    code: "T—05",
    description:
      "Leveraging AI tools thoughtfully to accelerate prototyping, explore architectures, and refine code quality.",
  },
];

export const PERSONAL_SKILLS: SkillItem[] = [
  {
    name: "Creative Problem Solving",
    category: "personal",
    code: "P—01",
    description:
      "Approaching unfamiliar challenges by breaking them down and testing practical, original solutions.",
  },
  {
    name: "Communication",
    category: "personal",
    code: "P—02",
    description:
      "Explaining technical and creative ideas clearly across peers, teachers, and collaborative projects.",
  },
  {
    name: "Open-Mindedness",
    category: "personal",
    code: "P—03",
    description:
      "Staying receptive to feedback, new tools, and different perspectives when iterating on a concept.",
  },
  {
    name: "Creativity",
    category: "personal",
    code: "P—04",
    description:
      "Blending visual storytelling, editorial aesthetics, and digital technology into distinct experiences.",
  },
  {
    name: "Perseverance",
    category: "personal",
    code: "P—05",
    description:
      "Pushing through debugging, learning curves, and complex builds until an idea becomes real.",
  },
];

export interface ProjectData {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  summary: string;
  background: string;
  objective: string;
  contribution: string[];
  technologies: string[];
  statusNote: string;
  accentStyle: "red-cutout" | "white-editorial" | "dark-blueprint";
  internalDemoHref?: string;
}

export const PROJECTS: ProjectData[] = [
  {
    slug: "qareeb",
    number: "01",
    title: "QAREEB",
    shortTitle: "QAREEB",
    category: "DIGITAL PLATFORM",
    summary:
      "A digital platform project focused on building a useful, accessible digital experience for navigating everyday procedures and information.",
    background:
      "Navigating administrative procedures and public service requirements can feel fragmented and confusing. QAREEB was conceived as a structured digital companion to bring clarity, checklists, and guidance closer to users.",
    objective:
      "Build a clean, structured web platform where users can explore procedures, organize required document checklists, and interact with guided digital tools.",
    contribution: [
      "Concept direction and user-focused digital experience design.",
      "Structuring multi-page navigation, procedure organization, and interactive checklist flows.",
      "Iterative prototyping and UI refinement using modern web technologies and AI-assisted development.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Zod"],
    statusNote:
      "Active web platform prototype housed in this repository. Visual previews below reflect the project architecture; no fabricated user metrics are claimed.",
    accentStyle: "red-cutout",
    internalDemoHref: "/procedures",
  },
  {
    slug: "education-platform",
    number: "02",
    title: "EDUCATIONAL VIDEO PLATFORM",
    shortTitle: "EDU VIDEO",
    category: "WEB CONCEPT",
    summary:
      "A website concept designed to help students share educational presentation videos with teachers in an organized learning space.",
    background:
      "Students frequently prepare video presentations for school assignments, yet sharing large files or tracking teacher feedback across scattered messaging apps is messy.",
    objective:
      "Design a dedicated, distraction-free web concept that streamlines how students submit presentation videos and how teachers review them.",
    contribution: [
      "Defining the core student-to-teacher video sharing workflow and page structure.",
      "Designing clear upload, presentation listing, and review interface concepts.",
      "Prototyping front-end layout ideas focused on clarity and ease of use.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "UI/UX Concept"],
    statusNote:
      "Concept & front-end design exploration. Visual frames represent honest interface mockups rather than a deployed production service.",
    accentStyle: "white-editorial",
  },
  {
    slug: "water-recycling",
    number: "03",
    title: "SMART WATER RECYCLING",
    shortTitle: "WATER TECH",
    category: "ENVIRONMENTAL TECH",
    summary:
      "A student environmental technology project exploring wastewater recycling and Arduino-based ideas for smarter water reuse.",
    background:
      "Water conservation is a critical challenge. As part of a student environmental technology initiative, this project explored how basic electronics and filtration concepts could work together.",
    objective:
      "Explore practical wastewater recycling concepts paired with introductory Arduino sensing ideas to monitor and encourage responsible water reuse.",
    contribution: [
      "Collaborating on the environmental concept and system flow for wastewater reuse.",
      "Exploring basic Arduino logic and sensor concepts for monitoring water stages.",
      "Presenting the project's purpose and technical idea clearly to an audience.",
    ],
    technologies: ["Arduino Basics", "Environmental Tech", "Hardware Concept"],
    statusNote:
      "Student environmental technology project. Diagrams and frames represent conceptual system architecture; no unverified field deployment metrics are claimed.",
    accentStyle: "dark-blueprint",
  },
];
