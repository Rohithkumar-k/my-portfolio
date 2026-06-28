import {
  mobile,
  backend,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  carrent,
  jobit,
  inkSync,
  tracker,
  threejs,
  nextjs,
  express,
  java,
  jwt,
  nextauth,
  socialSphere,
  vega,
  tesla,
  shopify,
  meta,
  starbucks,
  speedvitals,
  nestjs,
  reactNative,
  prisma,
  trpc,
  postgresql,
  initialLetterLogo,
  github,
} from "../assets";

const initialLetterIcon = initialLetterLogo;
const remainingLetters = "ohithkumar";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "education",
    title: "Education",
  },
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "projects",
    title: "Projects",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "achievements",
    title: "Achievements",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Software Developer",
    icon: web,
  },
  {
    title: "Frontend Developer",
    icon: mobile,
  },
];

const technologies = [
  {
    name: "Java",
    icon: java,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "PostgreSQL",
    icon: postgresql,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "GitHub",
    icon: github,
  },
];

const projects = [
  {
    name: "Third Eye AI for Blind",
    description:
      "An AI-powered smart walking stick designed to assist visually impaired individuals by detecting obstacles and recognizing objects in their surroundings, enhancing mobility and safety.",
    features: [
      "Obstacle detection using ultrasonic sensors.",
      "Vibration-based alerts for navigation assistance.",
      "AI-powered object detection and recognition.",
      "Mobile connectivity for real-time monitoring.",
      "Improved accessibility and independence for visually impaired users.",
    ],
    tags: [
      {
        name: "Artificial Intelligence",
        color: "blue-text-gradient",
      },
      {
        name: "IoT",
        color: "green-text-gradient",
      },
      {
        name: "Ultrasonic Sensors",
        color: "pink-text-gradient",
      },
      {
        name: "Mobile Connectivity",
        color: "orange-text-gradient",
      },
    ],
    image: "/project1.png",
    source_code_link: "#",
    live_link: "https://vision-bridge-app.lovable.app",
  },
  {
    name: "API Integration Web Application",
    description:
      "A responsive web application that fetches and displays real-time data from a public API.",
    features: [
      "Developed a responsive web application fetching real-time data.",
      "Integrated API requests using the modern JavaScript Fetch API.",
      "Dynamically rendered live data such as weather and news information.",
      "Implemented robust error handling and responsive UI for better user experience.",
    ],
    tags: [
      { name: "JavaScript", color: "blue-text-gradient" },
      { name: "REST API", color: "green-text-gradient" },
      { name: "HTML/CSS", color: "pink-text-gradient" },
    ],
    image: "/pro1.png",
    source_code_link: "#",
    live_link: "https://data-fetcher-folio.lovable.app",
  },
  {
    name: "Real-Time Chat Application",
    description:
      "A real-time chat platform supporting instant messaging and multiple concurrent users.",
    features: [
      "Built a real-time chat application with full frontend and backend integration.",
      "Implemented instant message exchange using WebSocket/Socket.IO technology.",
      "Supported multiple users communicating simultaneously without latency.",
      "Designed a highly responsive and interactive chat interface.",
    ],
    tags: [
      { name: "Node.js", color: "green-text-gradient" },
      { name: "Socket.IO", color: "blue-text-gradient" },
      { name: "JavaScript", color: "pink-text-gradient" },
    ],
    image: "/pro2.png",
    source_code_link: "#",
    live_link: "https://chat-express-room.lovable.app",
  },
  {
    name: "Collaborative Document Editor",
    description:
      "A real-time collaborative editor allowing multiple users to seamlessly edit documents simultaneously.",
    features: [
      "Developed a collaborative document editor allowing live multi-user editing.",
      "Built a dynamic and highly responsive user interface using React.js.",
      "Implemented robust backend services with Node.js, storing data in MongoDB.",
      "Enabled instant live synchronization of document changes across all connected users.",
    ],
    tags: [
      { name: "React.js", color: "blue-text-gradient" },
      { name: "Node.js", color: "green-text-gradient" },
      { name: "MongoDB", color: "pink-text-gradient" },
    ],
    image: "/pro3.png",
    source_code_link: "#",
    live_link: "https://omni-stack-app-90.lovable.app",
  },
  {
    name: "Productivity Analytics Extension",
    description:
      "A Chrome extension that tracks web activity, classifies productivity, and generates analytics dashboards.",
    features: [
      "Created a Chrome extension to automatically track time spent on different websites.",
      "Classified websites intelligently as productive or unproductive based on user activity.",
      "Developed intuitive analytics dashboards to visualize personal productivity trends.",
      "Generated detailed weekly productivity reports and securely stored user activity data.",
    ],
    tags: [
      { name: "Chrome Extension API", color: "blue-text-gradient" },
      { name: "JavaScript", color: "orange-text-gradient" },
      { name: "MongoDB", color: "green-text-gradient" },
    ],
    image: "/pro4.png",
    source_code_link: "#",
    live_link: "https://web-zen-analytics.lovable.app",
  },
];

const experiences = [
  {
    title: "IoT Domain Intern",
    company_name: "Sairam Techno Incubator Foundation",
    icon: speedvitals,
    iconBg: "#383E56",
    date: "Duration: 30 Days",
    points: [
      "Completed hands-on training in IoT and App Development.",
      "Worked with ESP32, sensors, and real-time IoT applications.",
      "Explored mobile app connectivity for monitoring and controlling smart devices.",
      "Assisted in conducting IoT awareness and training sessions for school students.",
      "Developed practical knowledge of smart automation systems and connected devices.",
    ],
  },
  {
    title: "Full Stack Development Intern",
    company_name: "CodTech IT Solutions",
    icon: meta,
    iconBg: "#E6DEDD",
    date: "Online Internship",
    points: [
      "Gained practical experience in full-stack web development concepts.",
      "Worked on frontend and backend development tasks.",
      "Developed responsive web pages using modern web technologies.",
      "Improved knowledge of database integration and web application development.",
      "Collaborated on project-based assignments and software development workflows.",
    ],
  },
];

export const educationList = [
  {
    title: "Bachelor of Technology (B.Tech) – CSBS",
    institution_name: "Sri Sairam Engineering College, Chennai",
    iconBg: "#383E56",
    date: "2023 – 2027 | Current CGPA: 8.23",
    points: [
      "Affiliated to Anna University.",
      "Pursuing a degree in Computer Science and Business Systems with a focus on software development, database management, Artificial Intelligence, and Internet of Things (IoT).",
      "Actively engaged in technical projects, internships, certifications, and industry-oriented learning.",
      "Developing strong problem-solving, programming, and analytical skills through academic and practical experiences.",
    ],
  },
  {
    title: "Higher Secondary Education (Class XII)",
    institution_name: "Vivekananda Vidyalaya Matriculation Higher Secondary School, Madurantakam",
    iconBg: "#E6DEDD",
    date: "Completed: 2023 | Percentage: 89.1%",
    points: [
      "Completed higher secondary education with a strong academic foundation.",
      "Developed analytical thinking and problem-solving abilities through Mathematics and Computer Science studies.",
      "Actively participated in academic and co-curricular activities that enhanced communication and teamwork skills.",
    ],
  },
];

const achievements = [
  {
    title: "JAVA Full Stack with React JS & AI",
    subtitle: "National Level Short Term Training Program - 2K24",
    organization: "SRI SAIRAM ENGINEERING COLLEGE & Brainovision",
    date: "Dec 2024",
    image: "/cert1.png.jpg",
  },
  {
    title: "National Level Online Quiz",
    subtitle: "Independence Day 2025",
    organization: "Bureau of Indian Standards (BIS)",
    date: "Aug 2025",
    image: "/cert2.jpg",
  },
  {
    title: "Cloud Computing",
    subtitle: "NPTEL Online Certification (58%)",
    organization: "IIT Kharagpur",
    date: "Jul-Oct 2025",
    image: "/cert3.jpg",
  },
  {
    title: "Coordinator - STANDARD SPECTRUM 5.0",
    subtitle: "Certificate of Appreciation",
    organization: "BIS - Student Chapter",
    date: "Aug 2025",
    image: "/cert4.png",
  },
  {
    title: "Volunteer - FESTX'25",
    subtitle: "Certificate of Recognition",
    organization: "SRI SAIRAM ENGINEERING COLLEGE",
    date: "Oct 2025",
    image: "/cert5.png",
  },
  {
    title: "Certificate 6",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert6.png",
  },
  {
    title: "Certificate 7",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert7.png",
  },
  {
    title: "Certificate 8",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert8.png",
  },
  {
    title: "Certificate 9",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert9.png",
  },
  {
    title: "Certificate 10",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert10.png",
  },
  {
    title: "Certificate 11",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert11.png",
  },
  {
    title: "Certificate 12",
    subtitle: "Achievement",
    organization: "",
    date: "",
    image: "/cert12.png",
  },
];

const testimonials = [];

export {
  services,
  technologies,
  experiences,
  achievements,
  testimonials,
  projects,
  initialLetterIcon,
  remainingLetters,
};
