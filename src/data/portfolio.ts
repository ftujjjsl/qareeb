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
      "Building core academic habits in Morocco while developing a strong curiosity for how computers, software, and digital systems work.",
    visualLabel: "EARLY CURIOSITY",
    accent: "white",
  },
  {
    id: "intro-programming",
    period: "STAGE 02",
    tag: "WEB BASICS",
    title: "Introduction to Programming",
    description:
      "Learning the building blocks of the web—structuring pages with HTML, shaping layouts with CSS, and adding interactivity with JavaScript.",
    visualLabel: "HTML / CSS / JS",
    accent: "red",
  },
  {
    id: "arduino-basics",
    period: "STAGE 03",
    tag: "HARDWARE",
    title: "Basic Arduino Exploration",
    description:
      "Experimenting with basic Arduino concepts, sensors, and simple circuits to understand how code interacts with the physical world.",
    visualLabel: "ARDUINO BASICS",
    accent: "dark",
  },
  {
    id: "ai-assisted-dev",
    period: "STAGE 04",
    tag: "AI WORKFLOW",
    title: "AI-Assisted Development",
    description:
      "Using Artificial Intelligence as a practical learning and prototyping partner to debug problems and explore modern web architectures.",
    visualLabel: "AI × DEVELOPMENT",
    accent: "red",
  },
  {
    id: "personal-projects",
    period: "STAGE 05",
    tag: "DIGITAL BUILDS",
    title: "Personal Digital Projects",
    description:
      "Building QAREEB and exploring AI assistant interface concepts like J.A.R.V.I.S. to turn ideas into structured digital experiences.",
    visualLabel: "QAREEB & J.A.R.V.I.S.",
    accent: "white",
  },
  {
    id: "environmental-tech",
    period: "STAGE 06",
    tag: "GREEN TECH",
    title: "Water Recycling Project",
    description:
      "Participating in a student environmental technology project exploring wastewater recycling and Arduino-based monitoring ideas.",
    visualLabel: "WATER RECYCLING",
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
      "Semantic document structure, accessible landmarks, and clean markup foundations.",
  },
  {
    name: "CSS",
    category: "technical",
    code: "T—02",
    description:
      "Editorial layouts, responsive grids, custom typography styling, and clip-path compositions.",
  },
  {
    name: "JavaScript",
    category: "technical",
    code: "T—03",
    description:
      "Interactive DOM behavior, client-side logic, form validation, and dynamic application flows.",
  },
  {
    name: "Arduino Basics",
    category: "technical",
    code: "T—04",
    description:
      "Introductory microcontroller logic and sensor concepts for student hardware and environmental ideas.",
  },
  {
    name: "AI-Assisted Development",
    category: "technical",
    code: "T—05",
    description:
      "Using AI tools to accelerate prototyping, understand architectures, and refine code.",
  },
];

export const PERSONAL_SKILLS: SkillItem[] = [
  {
    name: "Creative Problem Solving",
    category: "personal",
    code: "P—01",
    description:
      "Breaking down unfamiliar challenges and testing practical solutions.",
  },
  {
    name: "Communication",
    category: "personal",
    code: "P—02",
    description:
      "Explaining technical and creative ideas clearly across peers, teachers, and team projects.",
  },
  {
    name: "Open-Mindedness",
    category: "personal",
    code: "P—03",
    description:
      "Staying receptive to feedback, new tools, and different perspectives when iterating.",
  },
  {
    name: "Creativity",
    category: "personal",
    code: "P—04",
    description:
      "Combining visual design and technology into distinctive digital experiences.",
  },
  {
    name: "Perseverance",
    category: "personal",
    code: "P—05",
    description:
      "Working through debugging and learning curves until a concept becomes real.",
  },
];

export interface ProjectScreenshot {
  id: string;
  title: string;
  caption: string;
  kind: "image" | "placeholder";
  src?: string;
  alt?: string;
  neededNote?: string;
}

export interface ProjectData {
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  category: string;
  statusBadge: string;
  summary: string;
  background: string;
  objective: string;
  contribution: string[];
  technologies: string[];
  statusNote: string;
  themeAccent?: "red" | "cyan";
  internalDemoHref?: string;
  screenshots: ProjectScreenshot[];
}

export const PROJECTS: ProjectData[] = [
  {
    slug: "qareeb",
    number: "01",
    title: "QAREEB",
    shortTitle: "QAREEB",
    category: "DIGITAL PLATFORM",
    statusBadge: "ACTIVE PROTOTYPE",
    summary:
      "A digital platform built to help people in Morocco understand administrative procedures, organize required documents, and navigate public services.",
    background:
      "Administrative procedures can feel scattered and difficult to follow. QAREEB was designed as a structured web companion that organizes procedure steps, document checklists, and official links in one clear interface.",
    objective:
      "Build a practical, multi-page web platform where users can search procedures, track document checklists, and use a guided assistant.",
    contribution: [
      "Concept direction and user-focused digital experience structure.",
      "Organizing procedure categories, document checklists, and navigation flows.",
      "Iterative UI prototyping and refinement using Next.js, TypeScript, and AI-assisted development.",
    ],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "React", "Zod"],
    statusNote:
      "Active web platform housed in this repository. Main visual uses the genuine QAREEB platform graphic; additional UI screenshot slots are marked below until desktop/mobile captures are added.",
    themeAccent: "red",
    internalDemoHref: "/procedures",
    screenshots: [
      {
        id: "qareeb-main",
        title: "QAREEB — Platform Overview Graphic",
        caption: "Genuine QAREEB platform visual asset from the project repository.",
        kind: "image",
        src: "/images/hero-graphic.jpg",
        alt: "QAREEB digital platform overview illustration showing procedures, checklists, and security",
      },
      {
        id: "qareeb-procedures-slot",
        title: "Procedures Directory Interface",
        caption: "Placeholder — genuine screenshot of /procedures desktop/mobile view needed.",
        kind: "placeholder",
        neededNote: "Add a screenshot of the QAREEB /procedures directory page.",
      },
      {
        id: "qareeb-checklist-slot",
        title: "Document Checklist & Assistant",
        caption: "Placeholder — genuine screenshot of /dashboard/checklist or /dashboard/assistant needed.",
        kind: "placeholder",
        neededNote: "Add a screenshot of the interactive checklist or assistant view.",
      },
    ],
  },
  {
    slug: "jarvis",
    number: "02",
    title: "J.A.R.V.I.S.",
    shortTitle: "J.A.R.V.I.S.",
    category: "AI PERSONAL ASSISTANT",
    statusBadge: "CONCEPT / WORK IN PROGRESS",
    summary:
      "An AI Personal Assistant inspired by Iron Man's fictional assistant, exploring a futuristic dark interface with cyan and electric-blue accents, circular AI HUD, and voice interaction.",
    background:
      "Inspired by Iron Man's J.A.R.V.I.S., this project explores how a personal AI assistant can feel responsive, visual, and futuristic—moving beyond plain text boxes toward a circular HUD, voice waveform feedback, and conversational interaction.",
    objective:
      "Design and prototype a dark futuristic AI assistant interface featuring a circular HUD core, voice interaction states, and a clean conversation panel.",
    contribution: [
      "Visual direction centered on a dark HUD with cyan (#00E5FF) and electric-blue (#0088FF) accents.",
      "Designing the circular J.A.R.V.I.S. core visual and voice/conversation layout concepts.",
      "Exploring AI-assisted prototyping for interactive voice and chat workflows.",
    ],
    technologies: ["AI Interface Concept", "HTML / CSS", "JavaScript", "UI/UX Design"],
    statusNote:
      "Clearly identified as a Concept / Work in Progress. The main visual is the supplied J.A.R.V.I.S. core asset; voice and conversation UI frames below are marked as WIP concepts until full implementation screenshots are captured.",
    themeAccent: "cyan",
    screenshots: [
      {
        id: "jarvis-core",
        title: "J.A.R.V.I.S. — Circular AI Core Interface",
        caption: "Supplied J.A.R.V.I.S. futuristic circular HUD core in cyan and electric blue.",
        kind: "image",
        src: "/images/jarvis-core.jpg",
        alt: "J.A.R.V.I.S. circular futuristic AI interface with glowing cyan rings on a black background",
      },
      {
        id: "jarvis-voice-slot",
        title: "Voice Interaction Visualization (WIP)",
        caption: "Concept slot — real screenshot of the live voice-wave HUD needed once implemented.",
        kind: "placeholder",
        neededNote: "Add screenshot of the J.A.R.V.I.S. voice interaction screen when ready.",
      },
      {
        id: "jarvis-chat-slot",
        title: "AI Conversation Interface (WIP)",
        caption: "Concept slot — real screenshot of the AI conversation panel needed once implemented.",
        kind: "placeholder",
        neededNote: "Add screenshot of the J.A.R.V.I.S. conversation UI when ready.",
      },
    ],
  },
  {
    slug: "water-recycling",
    number: "03",
    title: "WATER RECYCLING PROJECT",
    shortTitle: "WATER RECYCLING",
    category: "ENVIRONMENTAL TECH",
    statusBadge: "STUDENT PROJECT",
    summary:
      "A student environmental technology project exploring wastewater recycling, filtration stages, and Arduino-based monitoring ideas.",
    background:
      "Water scarcity makes responsible water reuse an urgent topic. As part of a student environmental technology initiative, this project explored how simple filtration concepts and introductory Arduino electronics could support water recycling.",
    objective:
      "Explore practical wastewater recycling concepts paired with basic Arduino sensing ideas to encourage responsible water reuse.",
    contribution: [
      "Collaborating on the environmental concept and multi-stage filtration flow.",
      "Exploring introductory Arduino logic and sensor ideas for monitoring water stages.",
      "Preparing and presenting the project's purpose and technical concept.",
    ],
    technologies: ["Arduino Basics", "Environmental Tech", "Hardware Concept"],
    statusNote:
      "Student environmental technology project. Real physical prototype or team presentation photos have not been uploaded yet—placeholders below show which genuine photos are needed.",
    themeAccent: "red",
    screenshots: [
      {
        id: "water-main-slot",
        title: "Main Prototype / Project Setup Photo",
        caption: "Placeholder — genuine photo of the water recycling prototype needed.",
        kind: "placeholder",
        neededNote: "Upload a real photo of the water recycling prototype or model.",
      },
      {
        id: "water-arduino-slot",
        title: "Arduino & Sensor Wiring",
        caption: "Placeholder — genuine photo of the Arduino board / sensor setup needed.",
        kind: "placeholder",
        neededNote: "Upload a real photo of the Arduino components or circuit.",
      },
      {
        id: "water-presentation-slot",
        title: "Filtration Stages / Student Presentation",
        caption: "Placeholder — genuine photo of the filtration stages or presentation needed.",
        kind: "placeholder",
        neededNote: "Upload a real photo of the filtration test or project presentation.",
      },
    ],
  },
];
