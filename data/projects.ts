export type Project = {
  slug: string;
  title: string;
  category:
    | "Technology and Engineering"
    | "Business and Entrepreneurship"
    | "Organisational Initiatives"
    | "Research and Experiments";
  date: string;
  technologies?: string;
  overview: string;
  problem: string;
  approach: string;
  outcomes: string;
};

export const projects: Project[] = [
  {
    slug: "esp32-gps-drone-spraying-dashboard",
    title: "Drone Spray Integrated Dashboard",
    category: "Technology and Engineering",
    date: "TechToGreen · July 2025 – March 2026",
    technologies: "Python · PyQt5 · ESP32 · GPS",
    overview:
      "A GPS-enabled precision agriculture monitoring platform for drone-based spraying missions.",
    problem:
      "Improve operational visibility and decision-making during drone-based spraying missions.",
    approach:
      "Integrated ESP32 data acquisition with real-time geospatial visualisation, geo-fencing boundary management and spray analytics.",
    outcomes:
      "Architected and deployed the monitoring platform with automated data acquisition pipelines.",
  },
  {
    slug: "lora-ultrasonic-safety-helmet",
    title: "Smart Industrial Safety Helmet",
    category: "Technology and Engineering",
    date: "TechToGreen · July 2025 – March 2026",
    technologies: "ESP32 · LoRa SX1278 · Ultrasonic sensors",
    overview:
      "An IoT-based industrial safety helmet designed for personnel working in high-risk environments.",
    problem:
      "Support hazard detection and emergency signalling for personnel operating in high-risk environments.",
    approach:
      "Combined ultrasonic sensing with ESP32 control, LoRa communication and fail-safe alert mechanisms.",
    outcomes:
      "Engineered a system for real-time hazard detection and long-range emergency signalling.",
  },
  {
    slug: "yolov8-crop-detection",
    title: "AI-Powered Crop Disease Detection & Mapping",
    category: "Technology and Engineering",
    date: "TechToGreen · July 2025 – March 2026",
    technologies: "YOLOv8 · ONNX Runtime · OpenCV · GPS · Streamlit",
    overview:
      "An AI-driven crop health intelligence system for disease detection, spatial mapping and agronomic recommendations.",
    problem:
      "Automate crop disease identification and connect detections with their geographic locations.",
    approach:
      "Built an end-to-end system using YOLOv8, ONNX Runtime, OpenCV, GPS geotagging and interactive analytics dashboards.",
    outcomes:
      "Automated disease detection, spatial mapping and agronomic recommendation generation.",
  },
  {
    slug: "soil-monitoring-dashboard",
    title: "ESP32 Soil Intelligence Dashboard",
    category: "Technology and Engineering",
    date: "TechToGreen · July 2025 – March 2026",
    technologies: "ESP32 · FastAPI · Bluetooth · PySide6 · SQLite",
    overview:
      "A smart agriculture monitoring ecosystem delivering real-time soil-health insights.",
    problem:
      "Support data-driven agricultural decisions with connected soil telemetry and accessible analytics.",
    approach:
      "Led development of ESP32 telemetry, Bluetooth communication, FastAPI services, geospatial mapping and data visualisation.",
    outcomes:
      "Delivered real-time analytics and actionable soil-health insights.",
  },
  {
    slug: "bno055-smart-pen",
    title: "Smart Pen Motion Tracking System",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    technologies: "ESP32 · BNO055 IMU · Sensor fusion · Kalman filter · Bluetooth",
    overview:
      "An embedded sensor-fusion platform for tracking pen motion and reconstructing handwriting trajectories.",
    problem:
      "Reconstruct pen movement in three dimensions from inertial sensor data while managing drift.",
    approach:
      "Integrated IMU motion tracking, quaternion orientation estimation, Kalman filtering and zero-velocity-update drift compensation.",
    outcomes:
      "Enabled real-time 3D trajectory reconstruction and wireless handwriting-data transmission at 100 Hz.",
  },
  {
    slug: "jansetu-civic-platform",
    title: "JanSetu — AI-Powered Civic Operations Platform",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    technologies: "React Native · React · Node.js · PostgreSQL · Firebase · Gemini AI",
    overview:
      "A collaborative civic technology platform connecting citizen reporting, municipal administration and field operations.",
    problem:
      "Bring civic reporting, municipal workflows and field operations into a coordinated service platform.",
    approach:
      "Developed mobile, web and backend services for OTP authentication, role-based workflows, offline synchronisation, real-time notifications, complaint lifecycle management and geospatial analytics.",
    outcomes:
      "Integrated AI-assisted support, community engagement and analytics-driven decision tools in one platform.",
  },
  {
    slug: "spotter-gps",
    title: "Spotter GPS — Bluetooth Communication Terminal",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    technologies: "Android · Java · Bluetooth SPP · Material Design",
    overview:
      "A native Android application for communicating with GPS tracking devices in the field.",
    problem:
      "Enable reliable field communication and data logging with GPS devices over Bluetooth.",
    approach:
      "Implemented device discovery, persistent Bluetooth Serial Port Profile connections, chat-based data exchange, background services and configurable logging.",
    outcomes:
      "Supports field monitoring and diagnostics for GPS tracking devices.",
  },
  {
    slug: "counter-assistant-translation",
    title: "Counter Assistant — Real-Time Voice Translation",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    technologies: "Python · Streamlit · Bhashini API",
    overview:
      "A multilingual speech-processing platform designed for railway counters and public-service environments.",
    problem:
      "Support communication between people who speak different languages in public-service settings.",
    approach:
      "Built a split-screen interface with real-time voice capture, ASR–NMT–TTS translation workflows, conversation management and audio playback.",
    outcomes:
      "Designed for low-latency cross-language communication.",
  },
  {
    slug: "shark-tank-vit-ap",
    title: "Shark Tank VIT-AP",
    category: "Organisational Initiatives",
    date: "[VERIFY PROJECT DATE]",
    overview:
      "An institutional entrepreneurship initiative associated with organisational and event leadership.",
    problem: "[ADD VERIFIED CONTEXT]",
    approach: "[ADD ROLE AND EXECUTION DETAILS]",
    outcomes: "[ADD VERIFIED OUTCOMES]",
  },
  {
    slug: "vcipher",
    title: "VCipher",
    category: "Business and Entrepreneurship",
    date: "[VERIFY PROJECT DATE]",
    overview: "An entrepreneurial or organisational initiative.",
    problem: "[ADD VERIFIED PROJECT DESCRIPTION]",
    approach: "[ADD APPROACH]",
    outcomes: "[ADD VERIFIED OUTCOMES]",
  },
];
