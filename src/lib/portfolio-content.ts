export type PortfolioProjectImage = {
  src: string;
  position?: string;
};

export type PortfolioProject = {
  index: string;
  title: string;
  description: string;
  objectives: string[];
  approach: string;
  technologies: readonly string[];
  timeline: string;
  status?: string;
  image?: string;
  imagePosition?: string;
  images?: readonly PortfolioProjectImage[];
  slideshowIntervalMs?: number;
};

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    index: "01",
    title: "Physics & Chemistry Laboratory – Optical, Laser & Experimental Physics",
    description:
      "Conducted experiments involving laser optics, refraction, spectrum analysis, atoms and molecules, and Planck's constant. Recorded and analysed experimental data.",
    objectives: [
      "Investigate optical phenomena including laser behaviour, refraction, and spectral characteristics.",
      "Perform experimental determination of Planck's constant and study atomic and molecular properties.",
      "Record structured laboratory observations and analyse experimental datasets.",
    ],
    approach:
      "Executed controlled laboratory experiments using optical and spectral apparatus, systematically logging measurements and applying data analysis to interpret physical relationships.",
    technologies: ["Laser Optics", "Experimental Physics", "Spectrum Analysis", "Data Analysis"],
    timeline: "B.Tech Academic Laboratory",
    images: [
      { src: "/WhatsApp Image 2026-12-12 at 8.58.18 AM.jpeg", position: "object-center" },
      { src: "/WhatsApp Image 2026-12-12 at 8.58.19 AM.jpeg", position: "object-center" },
      { src: "/WhatsApp Image 2026-12-12 at 8.58.16 AM.jpeg", position: "object-center" },
      { src: "/WhatsApp Image 2026-12-12 at 8.58.18 AM (1).jpeg", position: "object-center" },
    ],
  },
  {
    index: "02",
    title: "Experimental Determination of Planck's Constant",
    description:
      "Conducted controlled laboratory experiments to determine Planck's constant by measuring threshold voltages across wavelengths and analysing energy–frequency relationships.",
    objectives: [
      "Measure threshold voltages across multiple optical wavelengths.",
      "Plot frequency versus threshold energy to experimentally determine Planck's constant.",
      "Compare measured values against the theoretical constant and evaluate experimental accuracy.",
    ],
    approach:
      "Recorded voltage–current characteristics across monochromatic light sources in the Physics laboratory and applied linear analysis on frequency–energy plots to extract Planck's constant.",
    technologies: ["Planck's Constant", "Quantum Optics", "Experimental Physics", "Data Analysis"],
    timeline: "B.Tech Academic Laboratory",
    image: "/WhatsApp Image 2026-12-12 at 8.58.20 AM.jpeg",
  },
  {
    index: "03",
    title: "Autonomous Rescue & Delivery Drone",
    description:
      "Designed a concept for an autonomous drone system for rescue and delivery applications, focusing on aerial mobility, autonomous navigation and emergency response.",
    objectives: [
      "Conceptualize an autonomous aerial platform suited for emergency response and payload delivery.",
      "Address autonomous navigation and aerial mobility requirements for rescue scenarios.",
    ],
    approach:
      "Formulated a system-level concept integrating autonomous flight navigation principles with aerial robotics architecture tailored for rescue and delivery missions.",
    technologies: ["Drone Technology", "Autonomous Systems", "Aerial Robotics", "Navigation"],
    timeline: "Engineering Concept",
    images: [
      { src: "/WhatsApp Image 2026-12-02 at 4.52.21 PM.jpeg", position: "object-center" },
      { src: "/WhatsApp Image 2026-12-02 at 4.32.42 PM (1).jpeg", position: "object-center" },
    ],
  },
  {
    index: "04",
    title: "Battery Intelligence & Digital Battery Passport",
    description:
      "Developed a sensor-based battery monitoring prototype integrating voltage, current, temperature and vibration sensing. Implemented a MATLAB dashboard and explored a QR-based Digital Battery Passport using SHA-256.",
    objectives: [
      "Monitor key battery operating parameters including voltage, current, temperature, and vibration.",
      "Visualize live and recorded battery telemetry through a dedicated MATLAB dashboard.",
      "Explore tamper-evident Digital Battery Passport records via QR codes and SHA-256 hashing.",
    ],
    approach:
      "Built an embedded sensing prototype around the VSDSquadron ULTRA platform and ADS1115 ADC to capture multi-sensor battery data, paired with a MATLAB interface and SHA-256-backed QR passport exploration.",
    technologies: ["VSDSquadron ULTRA", "MATLAB", "ADS1115", "Sensors", "Embedded Systems", "SHA-256"],
    timeline: "2026 · Prototype",
    images: [
      { src: "/WhatsApp Image 2026-12-02 at 3.45.39 PM.jpeg", position: "object-center" },
      { src: "/IMG-20260311-WA0035.jpg", position: "object-top" },
    ],
  },
  {
    index: "05",
    title: "EV Range Predictor – Intelligent Range Estimation",
    description:
      "Developed approaches for estimating electric vehicle driving range using battery parameters and energy consumption data, focusing on predictive modelling.",
    objectives: [
      "Estimate electric vehicle driving range from battery parameters and energy consumption patterns.",
      "Explore predictive modelling techniques for more informed range estimation.",
    ],
    approach:
      "Combined battery analytics and energy modelling workflows in MATLAB and Python to evaluate predictive range estimation approaches.",
    technologies: ["MATLAB", "Python", "Battery Analytics", "Energy Modelling", "Predictive Estimation"],
    timeline: "Academic & Technical Exploration",
    images: [
      { src: "/ev-range-predictor-login.jpg", position: "object-center" },
      { src: "/WhatsApp Image 2026-12-02 at 3.45.40 PM.jpeg", position: "object-center" },
    ],
  },
  {
    index: "06",
    title: "Smart Rural EV Charging Station",
    description:
      "Proposed a conceptual EV charging infrastructure design for rural settings, addressing energy management, accessibility and system architecture.",
    objectives: [
      "Design an accessible EV charging infrastructure concept tailored to rural environments.",
      "Address practical energy management and electrical system architecture considerations.",
    ],
    approach:
      "Structured a conceptual electrical and energy management architecture focused on reliability, accessibility, and rural deployment needs.",
    technologies: ["EV Charging Infrastructure", "Energy Management", "Electrical Systems", "System Design"],
    timeline: "Conceptual Infrastructure Design",
    slideshowIntervalMs: 10000,
    images: [
      { src: "/image.png", position: "object-center" },
      { src: "/image (1).png", position: "object-center" },
    ],
  },
  {
    index: "07",
    title: "Wireless Power Transfer for EV Charging & Energy Systems",
    description:
      "Exploring wireless electricity transfer for EV charging stations, EV batteries and energy systems using electromagnetic coupling.",
    objectives: [
      "Investigate contactless power transfer mechanisms for EV charging stations and battery systems.",
      "Explore electromagnetic coupling principles for broader energy system applications.",
    ],
    approach:
      "Studying electromagnetic coupling configurations and energy transfer fundamentals for wireless EV charging and energy systems.",
    technologies: ["Wireless Power Transfer", "Electromagnetic Coupling", "EV Charging", "Energy Systems"],
    timeline: "Active Exploration",
    status: "Ongoing",
    image: "/Wireless Power Transfer Coil Experiment.png",
  },
];

export type CertificateRecord = {
  index: string;
  title: string;
  label: string;
  category: string;
  organization?: string;
  date?: string;
  meta?: readonly { label: string; value: string }[];
  image?: string;
  images?: readonly string[];
};

export const certificateRecords: readonly CertificateRecord[] = [
  {
    index: "01",
    title: "EV Battery Intelligence Challenge 2026",
    label: "National Top 5 – India",
    category: "Competition",
    organization: "CHRIST (Deemed to be University) · VSD · CDAC",
    date: "2026",
    meta: [
      { label: "Team", value: "FIRE EV" },
      { label: "Prize", value: "₹15,000" },
    ],
    images: [
      "/Screenshot 2026-04-23 220036.png",
      "/WhatsApp Image 2026-12-02 at 4.33.27 PM.jpeg",
    ],
  },
  {
    index: "02",
    title: "Bharat Budget Quest 2026",
    label: "National-Level Selection",
    category: "National Recognition",
    date: "2026",
    meta: [{ label: "Recognition", value: "Selected among 12 lakh+ students" }],
    image: "/Screenshot 2026-12-06 220004.png",
  },
];

export const achievementItems = [
  {
    index: "01",
    name: "EV Battery Intelligence Challenge 2026",
    highlight: "TOP 5 IN INDIA",
    headline: "National Top 5 – India",
    statement:
      "Recognised among the Top 5 teams nationally in India for innovation in EV Battery Intelligence, competing with teams from across the country.",
    meta: [
      { label: "Team", value: "FIRE EV" },
      { label: "Award", value: "₹15,000 Cash Prize" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    index: "02",
    name: "Bharat Budget Quest 2026",
    highlight: "12 LAKH+ STUDENTS",
    headline: "Selected Among 12 Lakh+ Students Across India",
    statement:
      "Earned national-level recognition through selection among over 12 lakh participating students, with an opportunity for virtual interaction involving the Prime Minister of India and the Minister of Youth Affairs & Sports.",
    meta: [
      { label: "Recognition", value: "National-level selection" },
      { label: "Year", value: "2026" },
    ],
  },
  {
    index: "03",
    name: "Academic Excellence · B.Tech EEE",
    highlight: "TOP 10 IN CLASS",
    headline: "Top 10 in Class · 3.39/4.00 Average GPA",
    statement:
      "Maintained consistent academic standing in the Top 10 of the class across Semesters 1–5 at CHRIST University, Kengeri, with a calculated average GPA of 3.39/4.00.",
    meta: [
      { label: "Sem 1–5 GPAs", value: "3.56 · 3.20 · 3.39 · 3.26 · 3.52" },
      { label: "Average GPA", value: "3.39 / 4.00" },
      { label: "Standing", value: "Top 10 in Class" },
    ],
  },
  {
    index: "04",
    name: "Engineering & Research Portfolio",
    highlight: "6 PROJECTS",
    headline: "6 Engineering & Research Projects",
    statement:
      "Built and explored six multidisciplinary projects spanning Physics & Experimental Optics, EV Battery Intelligence, Embedded Systems, and Wireless Power Transfer.",
    meta: [
      { label: "Focus Areas", value: "Physics & Experimental Optics · EV Battery · Embedded Systems · WPT" },
      { label: "Scope", value: "6 Engineering & Research Projects" },
    ],
  },
] as const;

export const skillGroups = [
  {
    title: "Programming & Tools",
    items: ["MATLAB", "Python", "Data Analysis", "Supabase", "Microsoft Azure"],
    index: "01",
  },
  {
    title: "Electrical, Electronics & Embedded Systems",
    items: [
      "Embedded Systems",
      "Microcontrollers",
      "RISC-V",
      "Sensors & Instrumentation",
      "Circuit Fundamentals",
      "Battery Monitoring",
      "Hardware Prototyping",
      "Internet of Things (IoT)",
      "Industrial IoT",
    ],
    index: "02",
  },
  {
    title: "EV, Battery & Energy Systems",
    items: [
      "Battery Management Systems (BMS)",
      "Digital Battery Passport",
      "Wireless Power Transfer",
      "EV Charging Infrastructure",
      "Energy Modelling",
      "Predictive EV Range Estimation",
    ],
    index: "03",
  },
  {
    title: "Physics & Experimental Sciences",
    items: [
      "Laser Optics",
      "Refraction",
      "Spectrum Analysis",
      "Experimental Physics",
      "Atoms & Molecules",
      "Planck’s Constant",
      "Optics & Light",
      "Electromagnetic Theory",
      "Semiconductor Physics",
      "Modern Physics",
      "Chemical Reactions & Spectroscopy",
    ],
    index: "04",
  },
] as const;

export type WorkshopItem = {
  index: string;
  title: string;
  type: string;
  provider?: string;
  periodLabel: "Date" | "Duration" | "Status";
  periodValue: string;
  focus: string;
  isOngoing?: boolean;
  certificateImage?: string;
};

export const workshops: readonly WorkshopItem[] = [
  {
    index: "01",
    title: "Advanced Drone Technology (Air Taxi) Workshop",
    type: "Workshop Certificate",
    provider: "Bharat Space Education Research Centre (associated with IISc)",
    periodLabel: "Date",
    periodValue: "20 July 2025",
    focus: "Drone Technology, Air Mobility and Autonomous Systems.",
    certificateImage: "/WhatsApp Image 2026-04-23 at 9.51.34 PM.jpeg",
  },
  {
    index: "02",
    title: "Industrial Applications of Microcontrollers",
    type: "Certificate of Completion",
    provider: "L&T EduTech",
    periodLabel: "Duration",
    periodValue: "12 June 2025 – 2 October 2025",
    focus: "Microcontrollers and Industrial Applications.",
    certificateImage:
      "/A ALEX PAUL_Industrial Applications of Microcontrollers - A Practice Based Approach_pages-to-jpg-0001.jpg",
  },
  {
    index: "03",
    title: "Applied Industrial IoT",
    type: "Certificate of Completion",
    provider: "L&T EduTech",
    periodLabel: "Duration",
    periodValue: "1 November 2025 – 31 March 2026",
    focus: "Industrial Internet of Things.",
    certificateImage: "/A ALEX PAUL_Applied Industrial IoT_page-0001.jpg",
  },
  {
    index: "04",
    title: "Fundamentals of Microsoft Azure",
    type: "Certificate of Completion",
    provider: "L&T EduTech",
    periodLabel: "Duration",
    periodValue: "4 June 2026 – 31 August 2026",
    focus: "Cloud Computing and Microsoft Azure Fundamentals.",
    certificateImage: "/Screenshot 2026-12-06 215618.png",
  },
  {
    index: "05",
    title: "MATLAB Onramp",
    type: "Course Completion Certificate",
    provider: "MathWorks | Training Services",
    periodLabel: "Date",
    periodValue: "10 September 2025",
    focus: "MATLAB Fundamentals, Data Analysis and Computational Modelling.",
    certificateImage: "/Screenshot 2026-12-07 225855.png",
  },
  {
    index: "06",
    title: "Artificial Intelligence and Edge Computing",
    type: "Ongoing Programme",
    periodLabel: "Status",
    periodValue: "Ongoing / Testing",
    focus: "Artificial Intelligence and Edge Computing.",
    isOngoing: true,
  },
];

export const contactDetails = {
  email: "a.alex@btech.christuniversity.in",
  phone: "+91 8123360329",
  location: "Hubballi, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/aalex-paul-",
} as const;