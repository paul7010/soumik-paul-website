export type Experience = {
  organisation: string;
  role: string;
  period: string;
  type: string;
  description: string;
  initiatives: string[];
  logo?: string;
  logoAlt?: string;
  verified: boolean;
};

export const experiences: Experience[] = [
  {
    organisation: "TechToGreen Drone and Robotics Pvt. Ltd.",
    role: "Prototype Developer & Designer",
    period: "July 2025 – March 2026",
    type: "Professional engagement",
    logo: "/images/tech-to-green-logo.svg",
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
    logo: "/images/klenzo-pro-logo.svg",
    logoAlt: "Klenzo Pro logo",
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
