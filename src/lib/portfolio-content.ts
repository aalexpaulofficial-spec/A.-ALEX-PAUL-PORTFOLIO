export const portfolioProjects = [
  {
    title: "Physics & Chemistry Laboratory – Optical, Laser & Experimental Physics",
    description:
      "Explored laser optics, refraction, spectrum analysis, atoms and molecules, and experimental measurement through laboratory activities and data analysis.",
    technologies: ["Laser Optics", "Experimental Physics", "Spectrum Analysis", "Data Analysis"],
  },
  {
    title: "Autonomous Rescue & Delivery Drone",
    description:
      "Developed a concept for an autonomous drone system designed for rescue operations and delivery applications, focusing on aerial mobility, navigation and emergency response.",
    technologies: ["Drone Technology", "Autonomous Systems", "Aerial Robotics", "Navigation"],
  },
  {
    title: "Battery Intelligence & Digital Battery Passport",
    description:
      "Developed a sensor-based battery monitoring system to track voltage, current, temperature and vibration, with a MATLAB dashboard and QR-based Digital Battery Passport using SHA-256.",
    technologies: ["VSDSquadron ULTRA", "MATLAB", "ADS1115", "Sensors", "Embedded Systems", "SHA-256"],
  },
  {
    title: "EV Range Predictor – Intelligent Range Estimation",
    description:
      "Explored predictive approaches to estimate electric vehicle driving range using battery parameters and energy consumption data.",
    technologies: ["MATLAB", "Python", "Battery Analytics", "Energy Modelling", "Predictive Estimation"],
  },
  {
    title: "Smart Rural EV Charging Station",
    description:
      "Designed a conceptual EV charging infrastructure solution for rural areas, focusing on accessibility, energy management and charging system architecture.",
    technologies: ["EV Charging Infrastructure", "Energy Management", "Electrical Systems", "System Design"],
  },
  {
    title: "Wireless Power Transfer for EV Charging & Energy Systems",
    description:
      "Exploring wireless electricity transfer for EV charging stations, batteries and energy systems using electromagnetic coupling.",
    technologies: ["Wireless Power Transfer", "Electromagnetic Coupling", "EV Charging", "Energy Systems"],
    status: "Ongoing",
  },
] as const;

export const achievementItems = [
  {
    name: "EV Battery Intelligence Challenge 2026",
    distinction: "National Top 5",
    detail: "₹15,000 prize",
    index: "01",
  },
  {
    name: "Bharat Budget Quest 2026",
    distinction: "Selected among 12 lakh+ students",
    detail: "National-level selection",
    index: "02",
  },
] as const;

export const skillGroups = [
  {
    title: "Programming & Tools",
    items: ["MATLAB", "Python", "Data Analysis", "SHA-256"],
    index: "01",
  },
  {
    title: "Electrical, Electronics & Embedded Systems",
    items: [
      "VSDSquadron ULTRA",
      "ADS1115",
      "Sensors",
      "Embedded Systems",
      "Electrical Systems",
      "Experimental Physics",
      "Laser Optics",
      "Spectrum Analysis",
    ],
    index: "02",
  },
  {
    title: "EV, Battery & Energy Systems",
    items: [
      "Battery Analytics",
      "Energy Modelling",
      "Predictive Estimation",
      "EV Charging Infrastructure",
      "Energy Management",
      "Wireless Power Transfer",
      "Electromagnetic Coupling",
      "Energy Systems",
    ],
    index: "03",
  },
] as const;

export const workshops: readonly { title: string; provider: string; year: string }[] = [];

export const contactDetails = {
  email: "a.alex@btech.christuniversity.in",
  phone: "+91 8123360329",
  location: "Hubballi, Karnataka, India",
  linkedin: "https://www.linkedin.com/in/aalex-paul-",
  github: "https://github.com/aalexpaulofficial-spec",
} as const;