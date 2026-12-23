export type Project = {
  slug: string;
  title: string;
  category: "Technology and Engineering" | "Business and Entrepreneurship" | "Organisational Initiatives" | "Research and Experiments";
  date: string;
  overview: string;
  problem: string;
  approach: string;
  outcomes: string;
};

export const projects: Project[] = [
  {
    slug: "esp32-gps-drone-spraying-dashboard",
    title: "ESP32/GPS Drone Spraying Dashboard",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    overview: "A real-time monitoring and control interface supporting precision agriculture drone operations.",
    problem: "Operational drone spraying information needs to be visible and usable for monitoring and decision-making.",
    approach: "Integration of ESP32 and GPS systems with an application interface and real-time data visualisation.",
    outcomes: "[ADD DEPLOYMENT OR PERFORMANCE OUTCOME]",
  },
  {
    slug: "lora-ultrasonic-safety-helmet",
    title: "LoRa Ultrasonic Safety Helmet",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    overview: "A safety-focused helmet concept using ultrasonic sensing and LoRa communication.",
    problem: "[ADD VERIFIED PROBLEM STATEMENT]",
    approach: "[ADD APPROACH AND IMPLEMENTATION DETAILS]",
    outcomes: "[ADD VERIFIED OUTCOMES]",
  },
  {
    slug: "yolov8-crop-detection",
    title: "YOLOv8 Crop Detection System",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    overview: "A crop detection system built with YOLOv8.",
    problem: "[ADD VERIFIED PROBLEM STATEMENT]",
    approach: "[ADD MODEL, DATA AND IMPLEMENTATION DETAILS]",
    outcomes: "[ADD VERIFIED OUTCOMES]",
  },
  {
    slug: "soil-monitoring-dashboard",
    title: "ESP32 Soil Monitoring Dashboard",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    overview: "A soil monitoring dashboard using ESP32.",
    problem: "[ADD VERIFIED PROBLEM STATEMENT]",
    approach: "[ADD SENSORS AND IMPLEMENTATION DETAILS]",
    outcomes: "[ADD VERIFIED OUTCOMES]",
  },
  {
    slug: "bno055-smart-pen",
    title: "BNO055 Smart Pen",
    category: "Technology and Engineering",
    date: "[VERIFY PROJECT DATE]",
    overview: "A smart pen concept based on BNO055 motion sensing.",
    problem: "[ADD VERIFIED PROBLEM STATEMENT]",
    approach: "[ADD SENSOR AND SOFTWARE DETAILS]",
    outcomes: "[ADD VERIFIED OUTCOMES]",
  },
  {
    slug: "shark-tank-vit-ap",
    title: "Shark Tank VIT-AP",
    category: "Organisational Initiatives",
    date: "[VERIFY PROJECT DATE]",
    overview: "An institutional entrepreneurship initiative associated with organisational and event leadership.",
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
