// Professional experience timeline. Order = reverse chronological.

export interface ExperienceImage {
  // EDIT: drop files into the matching /public/images/experience/<slug>/ folder.
  src: string;
  alt: string;
  isPlaceholder?: boolean;
}

export interface ExperienceEntry {
  slug: string;
  org: string;
  role: string;
  dates: string;
  location?: string;
  summary: string;
  highlights: string[];
  capabilities: string[];
  images: ExperienceImage[];
}

export const experience: ExperienceEntry[] = [
  {
    slug: "kyrah-ai",
    org: "Kyrah.AI",
    role: "Software Engineering Intern",
    dates: "July 2026 — Present",
    summary:
      "Built and shipped user-facing features for an emotional well-being platform — wiring LLM workflows into the product and owning the evaluation loop that turns systematic response testing and user feedback into prioritized improvements.",
    highlights: [],
    capabilities: [
      "Full-stack development",
      "LLM integration",
      "Applied AI",
      "Evaluation & testing",
      "Product iteration",
    ],
    images: [],
  },
  {
    slug: "neuroleap",
    org: "NeuroLeap Corp",
    role: "Data Engineering Intern",
    dates: "January 2026 — June 2026",
    summary:
      "Designed the data architecture and backend collection behind AI-driven neurodevelopmental assessment tools, working inside a secure, HIPAA-conscious environment.",
    highlights: [
      "Designed a scalable data architecture — a star schema for patient and test records, with optimized wide tables for high-volume EEG, ECG, and EMG data",
      "Built and tested a Go REST API streaming IoT device-health metrics into an Oracle database for reliable backend collection",
    ],
    capabilities: [
      "Backend engineering",
      "Data architecture",
      "REST APIs (Go)",
      "Healthcare technology",
    ],
    images: [],
  },
  {
    slug: "amplify-analytix",
    org: "Amplify Analytix",
    role: "Data Analytics Consulting Intern",
    dates: "June 2023 — June 2024",
    summary:
      "Wrote SQL against large client datasets to build pricing-optimization and product-performance dashboards tracking key business metrics, and built predictive models surfacing key revenue drivers — translating the results into clear pricing and product recommendations.",
    highlights: [],
    capabilities: [
      "SQL & data analysis",
      "Predictive modeling",
      "Analytics dashboards",
      "Business decision translation",
    ],
    images: [],
  },
  {
    slug: "magikid-robotics",
    org: "Magikid Robotics",
    role: "Lead Coach & Curriculum Developer",
    dates: "December 2022 — September 2025",
    summary:
      "Coached several competitive VEX teams and taught more than 100 students ages 4–14 in robotics, coding, and engineering design. Designed standardized curriculum used across multiple programs while managing instructor scheduling and coordinating team operations.",
    highlights: [],
    capabilities: [
      "Coaching",
      "Curriculum development",
      "Program operations",
      "STEM education",
    ],
    images: [
      {
        src: "/images/experience/magikid/3d-printer-demo.jpg",
        alt: "Navya showing students a 3D printer at Magikid Robotics",
      },
      {
        src: "/images/experience/magikid/vex-coaching-session.jpg",
        alt: "Navya coaching students building a VEX robot on a competition table",
      },
    ],
  },
];
