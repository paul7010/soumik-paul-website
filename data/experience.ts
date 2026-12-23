export type Experience = {
  organisation: string;
  role: string;
  period: string;
  type: string;
  description: string;
  initiatives: string[];
  verified: boolean;
};

export const experiences: Experience[] = [
  {
    organisation: "TechToGreen Drone and Robotics Pvt. Ltd.",
    role: "Prototype Developer & Designer",
    period: "July 2025 – March 2026",
    type: "Professional engagement",
    description:
      "Designed and implemented embedded systems, IoT and AI solutions spanning precision agriculture and industrial safety applications.",
    initiatives: [
      "ESP32 and GPS-based drone spraying dashboard",
      "LoRa-based ultrasonic helmet",
      "YOLOv8-based crop detection",
      "ESP32 soil monitoring dashboard",
      "BNO055-based smart pen",
      "Drone operations monitoring and soil-health analytics",
      "Real-time data visualisation using FastAPI and OpenCV",
    ],
    verified: true,
  },
  {
    organisation: "Entrepreneurship Club, VIT-AP",
    role: "Vice-President",
    period: "June 2026 – October 2026",
    type: "Student organisation",
    description:
      "Managed stakeholder engagement and university operations while leading the execution of entrepreneurship initiatives and events.",
    initiatives: [
      "Managed approvals, logistics and execution for 5 events with 1,000+ cumulative footfalls",
      "Led ILLUMINATE Workshop and Eureka Pitching Competition in collaboration with IIEC VIT-AP and E-Cell IIT Bombay",
      "Supported the NEC 2026 team as Event Coordinator, securing a Top 15 national position",
      "Mentored the administrative team and improved operational workflows",
    ],
    verified: true,
  },
  {
    organisation: "IEEE WIE Student Affinity Group VIT-AP",
    role: "Vice Chair",
    period: "July 2026 – Present",
    type: "Student organisation",
    description:
      "Founding team member supporting the strategic development of IEEE WIE at VIT-AP.",
    initiatives: [
      "Technical empowerment and mentorship",
      "Industry engagement and professional development",
      "Women's participation and leadership in STEM",
    ],
    verified: true,
  },
  {
    organisation: "Bongojo — The Bengali Association of VIT-AP",
    role: "President",
    period: "April 2026 – October 2026",
    type: "Student organisation",
    description:
      "Revitalised the association's organisational structure, campus presence and visibility.",
    initiatives: [
      "Led teams across Events, Marketing, Design, PR and Research & Documentation",
      "Grew membership from 40 to 140+",
      "Increased monthly social media content views from 2.1K to 100K+",
      "Spearheaded large-scale cultural initiatives and campus events",
    ],
    verified: true,
  },
  {
    organisation: "OnlyClick",
    role: "Financial Architect",
    period: "September 2025 – November 2025",
    type: "Entrepreneurial initiative",
    description:
      "Developed financial and operational planning models to support growth and investment readiness.",
    initiatives: [
      "Financial projections",
      "Business modelling",
      "Marketing expenditure planning",
      "Fund utilisation",
      "Revenue forecasting and operational planning",
    ],
    verified: true,
  },
];
