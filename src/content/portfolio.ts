/**
 * ─────────────────────────────────────────────────────────────
 *  PORTFOLIO CONTENT — edit everything about the site here.
 * ─────────────────────────────────────────────────────────────
 *  • Leave a URL as "" to show a "coming soon" state instead of a link.
 *  • Replace public/resume.pdf with your real resume (same file name).
 *  • Contact form: paste a free Web3Forms access key (https://web3forms.com)
 *    into `contact.web3formsAccessKey` to receive messages in your inbox.
 *    While it is empty, the form opens the visitor's email app instead.
 */

import olistImg from "@/assets/project-olist.jpg";
import hotelImg from "@/assets/project-hotel.jpg";
import maintenanceImg from "@/assets/project-maintenance.jpg";

export const profile = {
  name: "Mohammed Shadil PK",
  shortName: "Shadil",
  logo: "MSPK",
  title: "Data Analyst",
  status: "Fresher",
  typingPhrases: [
    "Turning Data into Insights",
    "Power BI Developer",
    "Data Visualization Enthusiast",
    "Analytical Problem Solver",
  ],
  intro: [
    "I'm an aspiring Data Analyst passionate about transforming raw data into meaningful insights and interactive visual experiences. I enjoy exploring datasets, uncovering patterns, and building data-driven solutions that help businesses make smarter decisions.",
    "With hands-on experience in Power BI, SQL, Python, Excel, and data visualization, I aim to turn complex information into clear and actionable insights.",
  ],
  about: [
    "I'm Mohammed Shadil PK, a passionate and motivated aspiring Data Analyst. I enjoy working with data, discovering meaningful patterns, and presenting information through compelling visualizations.",
    "As a fresher, I'm continuously developing my analytical and technical skills through practical projects and real-world datasets. My goal is to transform data into valuable business insights and contribute to data-driven decision-making.",
  ],
  resumeUrl: "/resume.pdf?v=3",
};

// PLACEHOLDERS — replace with your real details.
export const contact = {
  email: "pkshadil031@gmail.com",
  linkedin: "https://linkedin.com/in/mohammed-shadil-pk-135571399",
  github: "https://github.com/mohammedshadil",
  web3formsAccessKey: "",
};

export type SkillGroup = {
  title: string;
  icon: "chart" | "code" | "analysis" | "design";
  blurb: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Data Visualization",
    icon: "chart",
    blurb: "Interactive dashboards and models that make numbers readable.",
    skills: [
      "Microsoft Power BI",
      "Power BI Dashboard Development",
      "DAX",
      "Power Query",
      "Data Modeling",
    ],
  },
  {
    title: "Programming & Querying",
    icon: "code",
    blurb: "Pulling, shaping and exploring data with code.",
    skills: ["SQL", "Python"],
  },
  {
    title: "Data Analysis",
    icon: "analysis",
    blurb: "From messy spreadsheets to clean, trustworthy insight.",
    skills: [
      "Microsoft Excel",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualization",
      "Business Intelligence",
    ],
  },
  {
    title: "Design",
    icon: "design",
    blurb: "Designing reports people actually understand.",
    skills: ["Dashboard Design", "Data Storytelling", "Analytical Problem Solving"],
  },
];

export type Project = {
  number: string;
  title: string;
  tools: string[];
  /** Shown when `tools` is empty, e.g. while the stack is unconfirmed. */
  toolsPlaceholder?: string;
  description: string;
  features?: string[];
  highlight?: string;
  image: string;
  imageAlt: string;
  liveUrl: string;
  githubUrl: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    number: "01",
    title: "Olist E-Commerce Sales Analysis",
    tools: ["Power BI", "DAX", "Power Query", "Data Modeling"],
    description:
      "An end-to-end e-commerce analytics project using the Brazilian Olist dataset. The project focuses on analyzing sales performance, customer behavior, product performance, delivery operations, payment methods, and geographical trends.",
    features: [
      "Executive Overview",
      "Sales Analysis",
      "Customer Analysis",
      "Product Analysis",
      "Order Analysis",
      "Payment Analysis",
    ],
    highlight:
      "Interactive 6-page Power BI dashboard with business-focused KPIs and visual insights.",
    image: olistImg,
    imageAlt: "Preview of the Olist e-commerce Power BI dashboard",
    liveUrl: "",
    githubUrl: "https://github.com/mohammedshadil/PowerBi-Project",
    featured: true,
  },
  {
    number: "02",
    title: "Hotel Reservation Analysis",
    tools: ["Microsoft Excel", "Excel Dashboard"],
    description:
      "This project focuses on analyzing hotel reservation data using Microsoft Excel to understand booking patterns, customer behaviour, cancellation trends and booking value. An interactive Excel dashboard was developed to transform raw reservation data into meaningful business insights. The analysis helps identify factors affecting cancellations, understand customer preferences and support better hotel management decisions.",
    image: hotelImg,
    imageAlt: "Preview of the hotel reservation analysis dashboard",
    liveUrl: "",
    githubUrl: "https://github.com/mohammedshadil/Excel-Project",
  },
  {
    number: "03",
    title: "Predictive Maintenance – Machine Failure Prediction Using Machine Learning",
    tools: ["Machine Learning", "Classification"],
    description:
      "This project focuses on predicting potential machine failures using Machine Learning classification algorithms. Using the AI4I 2020 Predictive Maintenance Dataset, the project analyzes machine operating conditions and sensor readings to identify whether a machine is likely to fail. The objective is to support proactive maintenance, reduce unexpected machine downtime, and minimize unnecessary maintenance costs.",
    image: maintenanceImg,
    imageAlt: "Preview of the predictive maintenance machine learning project",
    liveUrl: "",
    githubUrl: "https://github.com/mohammedshadil/Machine-Learning-Project",
  },
];

// Add more objects for more entries. Leave coursework [] to hide the chips.
export const education = [
  {
    qualification: "Bachelor of Computer Applications",
    institution: "Malabar College of Advanced Studies, Vengara",
    year: "2026",
    coursework: [] as string[],
  },
];

export const learningFocus = [
  {
    title: "Data Analytics",
    text: "Sharpening analysis workflows — cleaning, exploring and questioning real-world datasets.",
  },
  {
    title: "Business Intelligence",
    text: "Translating business questions into KPIs, models and decision-ready reports.",
  },
  {
    title: "Data Visualization",
    text: "Studying visual design principles to tell clearer stories with charts and dashboards.",
  },
];

// PLACEHOLDERS — replace or add certifications. Leave credentialUrl "" if none.
export const certifications = [
  {
    name: "Certification Name",
    issuer: "Issuing Organization",
    date: "Completion Date",
    credentialUrl: "",
  },
  {
    name: "Certification Name",
    issuer: "Issuing Organization",
    date: "Completion Date",
    credentialUrl: "",
  },
  {
    name: "Certification Name",
    issuer: "Issuing Organization",
    date: "Completion Date",
    credentialUrl: "",
  },
];

export const learningThroughProjects = [
  {
    title: "Hands-on Data Analytics Projects",
    text: "Working end-to-end on real public datasets — from raw files to finished insights.",
  },
  {
    title: "Practical Power BI Dashboard Development",
    text: "Building multi-page reports with DAX measures, drill-throughs and clean layouts.",
  },
  {
    title: "Data Cleaning and Transformation",
    text: "Shaping messy data with Power Query, Excel and Python so it can be trusted.",
  },
  {
    title: "Business-Oriented Data Analysis",
    text: "Framing every analysis around the business question it needs to answer.",
  },
];

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;
