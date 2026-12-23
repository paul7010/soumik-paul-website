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
    organisation: "IEEE WIE Student Affinity Group VIT-AP",
    role: "Vice Chair",
    period: "July 2026 – Present",
    type: "Student organisation",
    description:
      "Founding team member contributing to the strategic development of IEEE WIE at VIT-AP and women's participation and leadership in STEM.",
    initiatives: [
      "Technical empowerment and mentorship",
      "Industry engagement and professional development",
      "Building an inclusive environment for women in technology",
    ],
    verified: true,
  },
  {
    organisation: "Entrepreneurship Club, VIT-AP",
    role: "Vice-President",
    period: "June 2026 – October 2026",
    type: "Student organisation",
    description:
      "Managed university stakeholder engagement and event execution, while contributing to entrepreneurship programmes and the university's NEC team.",
    initiatives: [
      "Coordinated approvals, logistics and delivery for 5 events with 1,000+ cumulative footfalls, including VTAPP",
      "Led ILLUMINATE Workshop and Eureka Pitching Competition with IIEC VIT-AP and E-Cell IIT Bombay",
      "Coordinated the university's NEC 2026 team, which secured a Top 15 national position",
      "Mentored the administrative team and improved operational workflows",
    ],
    verified: true,
  },
  {
    organisation: "Bongojo — The Bengali Association of VIT-AP",
    role: "President",
    period: "April 2026 – October 2026",
    type: "Student organisation",
    description:
      "Revitalised Bongojo's organisational structure, campus presence and visibility.",
    initiatives: [
      "Led teams across Events, Marketing, Design, PR, and Research & Documentation",
      "Grew membership from 40 to 140+",
      "Increased monthly social media content views from 2.1K to 100K+",
      "Led large-scale cultural initiatives and campus events",
    ],
    verified: true,
  },
  {
    organisation: "Entrepreneurship Club, VIT-AP",
    role: "Head of External Affairs",
    period: "September 2025 – July 2026",
    type: "Student organisation",
    description:
      "Coordinated external stakeholders, university administration and event operations for campus entrepreneurship initiatives.",
    initiatives: [
      "Organised 10 entrepreneurship-focused events for 800+ attendees",
      "Coordinated approvals, venues, logistics and operational support with university offices",
      "Represented the club in NEC 2025; the team reached the IIT Bombay finals and placed in the national Top 30",
    ],
    verified: true,
  },
  {
    organisation: "TechToGreen Drone and Robotics Pvt. Ltd.",
    role: "Prototype Developer & Designer",
    period: "July 2025 – March 2026",
    type: "Professional engagement",
    description:
      "Designed and implemented embedded systems, IoT and AI solutions spanning precision agriculture and industrial safety applications.",
    initiatives: [
      "Architected and deployed a GPS-enabled drone spraying dashboard with ESP32, geospatial visualisation, geo-fencing and spray analytics",
      "Engineered an ESP32, LoRa SX1278 and ultrasonic-sensor industrial safety helmet with hazard detection and emergency signalling",
      "Developed a YOLOv8 crop disease detection and mapping system using ONNX Runtime, OpenCV, GPS and Streamlit",
      "Led an ESP32 soil intelligence dashboard with Bluetooth, FastAPI, PySide6, SQLite and real-time analytics",
    ],
    verified: true,
  },
  {
    organisation: "OnlyClick Domestic Fixes Pvt. Ltd.",
    role: "Financial Architect (Internship)",
    period: "September 2025 – November 2026",
    type: "Internship",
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
  {
    organisation: "Entrepreneurship Club, VIT-AP",
    role: "Lead — Event Management Team",
    period: "July 2025 – September 2025",
    type: "Student organisation",
    description:
      "Managed event operations and collaborated with cross-functional teams and external stakeholders on entrepreneurship initiatives.",
    initiatives: [
      "Managed Eureka! as part of IIT Bombay's National Entrepreneurship Challenge 2025",
      "Worked with 23 Ventures on a startup engagement initiative",
      "Delivered workshops supporting business communication and startup awareness",
    ],
    verified: true,
  },
  {
    organisation: "Bongojo — The Bengali Association of VIT-AP",
    role: "Event Organizer",
    period: "September 2025 – April 2026",
    type: "Student organisation",
    description:
      "Helped build the association's initial team and event operations.",
    initiatives: [
      "Recruited a 40-member core team",
      "Led 5 large-scale events with 2,000+ attendees",
      "Managed event budgets exceeding ₹55,000 and coordinated logistics and outreach",
    ],
    verified: true,
  },
];
