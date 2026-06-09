"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  Code,
  Database,
  Cloud,
  Palette,
  GitBranch,
  Layers,
  Briefcase,
  Calendar,
  MapPin,
  GraduationCap,
  Award,
  CheckCircle,
  ExternalLink,
  X,
  Eye,
  Download,
  Phone,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { AnimatePresence } from "framer-motion";
import Image from "next/image";

// Simple typing effect component used in the hero section
const TypingEffect: React.FC<{
  texts: string[];
  speed?: number;
  pause?: number;
  className?: string;
}> = ({ texts, speed = 100, pause = 1400, className = "" }) => {
  const [textIndex, setTextIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;
    const fullText = texts[textIndex];

    if (!isDeleting) {
      if (displayed.length < fullText.length) {
        timeout = setTimeout(
          () => setDisplayed(fullText.slice(0, displayed.length + 1)),
          speed,
        );
      } else {
        // pause before deleting
        timeout = setTimeout(() => setIsDeleting(true), pause);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(
          () => setDisplayed(fullText.slice(0, displayed.length - 1)),
          Math.max(40, speed / 2),
        );
      } else {
        setIsDeleting(false);
        setTextIndex((prev) => (prev + 1) % texts.length);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, textIndex, texts, speed, pause]);

  return (
    <p className={className} aria-live="polite">
      <span>{displayed}</span>
      <span
        className="inline-block w-1 h-6 bg-gray-400 ml-2 align-middle animate-pulse"
        aria-hidden="true"
      />
    </p>
  );
};

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Next.js" },
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    color: "from-purple-500 to-pink-500",
    skills: [{ name: "Node.js" }, { name: "Express" }],
  },
  {
    title: "Database & Cloud",
    icon: Cloud,
    color: "from-green-500 to-emerald-500",
    skills: [{ name: "MongoDB" }, { name: "MySql" }, { name: "Docker" }],
  },
  {
    title: "Design & Tools",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    skills: [{ name: "Vs Code" }, { name: "Post Man" }, { name: "Cursor" }],
  },
  {
    title: "DevOps & Tools",
    icon: GitBranch,
    color: "from-indigo-500 to-blue-500",
    skills: [
      { name: "Git" },
      { name: "CI/CD" },
      { name: "Linux" },
      { name: "Kubernetes" },
    ],
  },
  {
    title: "Mern Stack",
    icon: Cloud,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "MongoDB" },
      { name: "Express.js" },
      { name: "React.js" },
      { name: "Node.js" },
    ],
  },
];

const experiences = [
  {
    title: "Web Development Intern",
    company: "Prodigy InfoTech",
    location: "Online / India",
    period: "15 Dec 2024 - 15 Jan 2025",
    type: "Internship",
    description: [
      "Successfully completed a 1-month Web Development internship",
      "Worked on tasks involving HTML, CSS, and JavaScript",
      "Gained hands-on experience with modern web development tools",
      "Improved coding skills through real-world practice and assignments",
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React Js",
      "Tailwind Css",
      "Node",
      "Express",
      "Api",
    ],
  },
  {
    title: "Web Development Intern",
    company: "CodSoft",
    location: "Online / India",
    period: "20 Sep 2024 - 20 Oct 2024",
    type: "Internship",
    description: [
      "Successfully completed a 1-month Web Development internship at CodSoft",
      "Worked on tasks involving HTML, CSS, and JavaScript",
      "Used modern web development tools to build responsive web pages",
      "Enhanced coding and problem-solving skills through practical assignments",
    ],
    technologies: [
      "HTML",
      "CSS",
      "JavaScript",
      "React Js",
      "Bootsrap",
      "Node",
      "Express",
      "Api",
    ],
  },
];

const education = [
  {
    degree: "Bachelor of Technology in Computer Science Engineering",
    institution: "Silver Oak University",
    location: "Ahmedabad, India",
    period: "June 2022 - June 2026",
    type: "Bachelor's Degree",
    description: [
      "Currently pursuing Bachelor of Technology in Computer Science Engineering",
      "Relevant coursework: Data Structures, Algorithms, Database Management Systems, Web Development",
      "Actively learning Full Stack Web Development",
      "Participated in technical workshops and coding activities",
    ],
    achievements: [
      "Computer Science Engineering Student",
      "Web Development Enthusiast",
    ],
  },
  {
    degree: "RBSE (Class XII) – PCM",
    institution: "Govt. Senior Secondary School, Kalandri (Sirohi)",
    location: "Rajasthan, India",
    period: "June 2021 - June 2022",
    type: "Senior Secondary Education",
    description: [
      "Completed Class 12 education under the RBSE Board",
      "Core subjects: Physics, Chemistry, and Mathematics (PCM)",
      "Developed strong analytical thinking and problem-solving skills",
      "Built a solid academic foundation that sparked interest in technology",
    ],
    achievements: ["Pct: 65.40%", "RBSE Board Examination Completion"],
  },
  {
    degree: "RBSE (Class X)",
    institution: "Adarsh Vidya Mandir School, Kalandri (Sirohi)",
    location: "Rajasthan, India",
    period: "June 2019 - June 2020",
    type: "Secondary Education",
    description: [
      "Completed Class 10 education under the RBSE Board",
      "Built a strong academic foundation across core subjects",
      "Improved learning ability, discipline, and time management skills",
      "Actively participated in school activities that supported overall personality development",
    ],
    achievements: ["Pct: 70.50%", "RBSE Board Examination Completion"],
  },
];

const certificates = [
  {
    title: "Full Stack Development",
    issuer: "Apna College",
    date: "2024",
    credentialId: "67f78aa636723c0580b9419",
    description:
      "Gained hands-on experience in building responsive front-end applications and developing RESTful UI and backend APIs",
    verificationLink: "",
    category: "Web Development",
    icon: "💻",
    certificatePdf: "/certificates/apna-college-certificate.png",
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "MERN Stack Development",
    issuer: "Felix IT System",
    date: "2025",
    credentialId: "",
    description:
      "Built and deployed web applications with responsive frontends using React, Bootstrap, and Tailwind. Worked on backend APIs with Node.js and Express.js",
    verificationLink: "",
    category: "Web Development",
    icon: "💻",
    certificatePdf: "/certificates/felix-it-certificate.pdf",
    color: "from-purple-500 to-pink-500",
  },
  {
    title: "C Language",
    issuer: "SpyderWave Technology",
    date: "2022",
    credentialId: "",
    description:
      "A powerful and efficient language for system programming and building strong foundational programming skills",
    verificationLink: "",
    category: "Programming Language",
    icon: "🧠",
    certificatePdf: "/certificates/c-language.png",
    color: "from-indigo-500 to-blue-500",
  },
];

const projects = [
  {
    title: "Employee Mangment System",
    description: [
      " Fully responsive UI for all screen sizes",
      " User-friendly job search & application flow",
      "Job search, filtering, and easy application process",
      " Recruiter dashboard for posting and managing jobs",
      " Secure authentication and profile management",
      " Strengthened skills in problem-solving, system design, and real-world application development.",
    ],
    imgpho: "/jobPortal.png",
    technologies: ["HTML", "CSS", "JavaScript", "React Js", "Tailwind css"],
    github: "https://github.com/Praveensuthar12/EMS",
    live: "https://job-portal-mjlv.onrender.com/",
    featured: false,
  },
  {
    title: "Job Portal",
    description: [
      " Fully responsive UI for all screen sizes",
      " User-friendly job search & application flow",
      "Job search, filtering, and easy application process",
      " Recruiter dashboard for posting and managing jobs",
      " Secure authentication and profile management",
      " Strengthened skills in problem-solving, system design, and real-world application development.",
    ],
    imgpho: "/jobPortal.png",
    technologies: [
      "Node.js",
      "Express",
      "MongoDB",
      "JavaScript",
      "JWT",
      "bcrypt",
    ],
    github: "https://github.com/Praveensuthar12/Job_Portal",
    live: "https://job-portal-mjlv.onrender.com/",
    featured: false,
  },
  {
    title: "Note Pad",
    description: [
      "Developed a Notepad web application with functionality to add, edit, delete, and view notes in real time.",
      "Implemented a clean and responsive UI for easy note management and better user experience.",
      "Designed the app to efficiently handle CRUD operations, allowing users to organize and update notes seamlessly.",
    ],
    imgpho: "/pasteAppScrn.png",
    technologies: ["Html", "Css", "JavaScript", "Tailwind CSS"],
    github: "https://github.com/Praveensuthar12/Notepad",
    live: "https://notepad-inky-pi.vercel.app/",
    featured: true,
  },
  {
    title: "Zoom Clone",
    description: [
      "Built a Zoom Clone web application enabling real-time video and audio communication between users.",
      "Implemented user authentication and room-based meetings for secure and private video calls.",
      "Integrated WebRTC for peer-to-peer video streaming with low latency.",
      "Added features like mute/unmute, video on/off, and screen sharing for better user control",
      "Designed a responsive and user-friendly interface to support smooth meetings across devices.",
      "Used Socket.IO for real-time signaling and live participant updates.",
      "Implemented join via meeting link functionality for quick and easy access.",
      "Managed multiple participants in a single meeting room efficiently.",
    ],
    imgpho: "/zoomScrn.png",
    technologies: [
      "JavaScript",
      "React",
      "Node.js",
      "Socket.io",
      "MongoDB",
      "Express",
      "WebRTC",
    ],
    github: "https://github.com",
    live: "https://example.com",
    featured: true,
  },

  {
    title: "Weather Dashboard",
    description:
      "A beautiful weather dashboard with location-based forecasts, interactive maps, and detailed weather analytics.",
    imgpho: "/weatherScrn.png",
    technologies: [
      "Html",
      "Css",
      "JavaScript",
      "OpenWeather API",
      "Tailwind CSS",
    ],
    github: "https://github.com/Praveensuthar12/Weather__App",
    live: "https://praveensuthar12.github.io/Weather-app/",
    featured: false,
  },
  {
    title: "Loan Calculator",
    description:
      "A simple and responsive Loan Calculator built using HTML, CSS, and JavaScript. This tool helps users quickly calculate monthly EMI payments.",
    imgpho: "/loancalScrn.png",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Praveensuthar12/Loan-Calculate",
    live: "https://praveensuthar12.github.io/Loan-Calculate/",
    featured: false,
  },
  {
    title: "Random Joke",
    description:
      "The Random Joke Generator is a fun and interactive web project built using HTML, CSS, and JavaScript that fetches and displays a random joke from a public joke API every time a user clicks a button.",
    imgpho: "/jokeScrn.png",
    technologies: ["JavaScript", "HTML", "CSS", "API"],
    github: "https://github.com/Praveensuthar12/Random-Joke",
    live: "https://praveensuthar12.github.io/Random-Joke/",
    featured: false,
  },
  {
    title: "Shopper",
    description: [
      "Shopper is your one-stop online clothing store offering trendy fashion, premium quality, and affordable styles for men and women.",
      "Shop the latest outfits, accessories, and more!",
    ],
    imgpho: "/shopperScrn.png",
    technologies: ["HTML", "CSS", "JavaScript", "React JS"],
    github: "https://github.com/Praveensuthar12/shopper",
    live: "https://shopper-orcin-nine.vercel.app/",
    featured: false,
  },

  {
    title: "Furniture Website",
    description: [
      "We are a modern furniture brand dedicated to helping you create a home you love.",
      " Our mission is to provide high-quality, beautifully designed furniture that fits every lifestyle and budget.",
    ],
    imgpho: "/furnitureScrn.png",
    technologies: ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap"],
    github: "https://github.com/Praveensuthar12/Furniture-web-page/",
    live: "https://praveensuthar12.github.io/Furniture-web-page/",
    featured: false,
  },
];

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [selectedCert, setSelectedCert] = useState<
    (typeof certificates)[0] | null
  >(null);
  const [viewPdf, setViewPdf] = useState(false);
  const [viewResume, setViewResume] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);

  // Detect small screens so we can show a mobile-friendly Image instead of the PDF object
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const handler = (e: MediaQueryListEvent | MediaQueryList) =>
      setIsMobileView("matches" in e ? e.matches : mq.matches);
    // Initialize
    setIsMobileView(mq.matches);
    // Add listener (supports older and newer API)
    if (mq.addEventListener) mq.addEventListener("change", handler as any);
    else mq.addListener(handler as any);
    return () => {
      if (mq.removeEventListener)
        mq.removeEventListener("change", handler as any);
      else mq.removeListener(handler as any);
    };
  }, []);

  // Prevent background scrolling while the resume modal is open
  useEffect(() => {
    if (viewResume) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [viewResume]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format the message for WhatsApp
    const whatsappMessage = `*New Contact Form Submission*

*Name:* ${formData.name}
*Email:* ${formData.email}
*Subject:* ${formData.subject}

*Message:*
${formData.message}`;

    // Encode the message for URL
    const encodedMessage = encodeURIComponent(whatsappMessage);

    // WhatsApp number:
    const whatsappNumber = "7014874077";
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, "_blank");

    // Reset form and show success message
    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: "", email: "", subject: "", message: "" });

    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="pt-16">
      {/* main about section */}
      <section
        id="about"
        className="relative min-h-screen flex items-center bg-gradient-to-br from-gray-950 via-gray-900 to-black px-6 lg:px-20"
      >
        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center py-20">
          {/* LEFT SIDE - CONTENT */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="inline-block px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium">
              &#128075; Hello, I&#39;m
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight">
              <span className="text-white">Praveen</span>{" "}
              <span className="text-white">Suthar</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-xl mx-auto lg:mx-0">
              MERN Stack Developer passionate about building scalable web
              applications and crafting beautiful user experiences with clean
              and efficient code.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-4">
              <a
                href="resume/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-white transition-all duration-300 shadow-lg shadow-blue-500/20 inline-block text-center"
              >
                View Resume
              </a>

              <a
                href="#contact"
                className="px-8 py-4 border border-gray-700 hover:border-blue-500 rounded-xl font-semibold text-gray-300 hover:text-white transition-all duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Skills Tags */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 pt-4">
              {["MongoDB", "Express", "React", "Node.js"].map((tech, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-full text-sm text-gray-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* RIGHT SIDE - Image + STATS */}
          <div className="relative flex flex-col items-center">
            {/* Floating Stats Cards */}
            <div className="grid grid-cols-2 gap-4 mt-10 w-full max-w-md">
              <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-blue-400">10+</h3>
                <p className="text-sm text-gray-400">Projects</p>
              </div>

              <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-purple-400">4+</h3>
                <p className="text-sm text-gray-400">Years Learning</p>
              </div>

              <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-green-400">100%</h3>
                <p className="text-sm text-gray-400">Dedication</p>
              </div>

              <div className="bg-gray-900/70 backdrop-blur-md border border-gray-800 p-6 rounded-2xl text-center">
                <h3 className="text-3xl font-bold text-orange-400">24/7</h3>
                <p className="text-sm text-gray-400">Learning</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Detail Section */}
      <section
        id="about-detail"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Get to know more about my journey, passion, and what drives me as
              a developer
            </p>
          </motion.div>

          {/* Main Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Left Column - Main Story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2 space-y-6"
            >
              <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-950 border border-gray-800 rounded-2xl p-8 md:p-10 overflow-hidden">
                {/* Decorative gradient overlay */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                      <Code className="text-white" size={24} />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                      Who I Am
                    </h3>
                  </div>

                  <div className="space-y-4 text-gray-300 leading-relaxed">
                    <p className="text-lg">
                      I&#39;m a passionate{" "}
                      <span className="text-blue-400 font-semibold">
                        MERN Stack Developer
                      </span>{" "}
                      with a love for creating innovative solutions and
                      beautiful user experiences. With expertise in modern web
                      technologies, I bring ideas to life through clean,
                      efficient code.
                    </p>
                    <p className="text-lg">
                      When I&#39;m not coding, you can find me exploring new
                      technologies, contributing to open-source projects, or
                      sharing knowledge with the developer community.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6"
            >
              <div className="relative bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-2xl p-6 overflow-hidden group hover:border-blue-500/50 transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center">
                      <Layers className="text-white" size={20} />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                      10+
                    </div>
                  </div>
                  <p className="text-gray-400 font-medium">
                    Projects Completed
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    Successfully delivered
                  </p>
                </div>
              </div>

              <div className="relative bg-gradient-to-br from-gray-900 to-gray-950 border border-gray-800 rounded-2xl p-6 overflow-hidden group hover:border-purple-500/50 transition-all duration-300">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                      <Award className="text-white" size={20} />
                    </div>
                    <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      60%
                    </div>
                  </div>
                  <p className="text-gray-400 font-medium">Satisfaction</p>
                  <p className="text-sm text-gray-500 mt-2">
                    Client satisfaction rate
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Additional Info Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500/20 to-cyan-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Code className="text-blue-400" size={24} />
              </div>
              <h4 className="text-lg font-semibold text-gray-100 mb-2">
                Clean Code
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Writing maintainable and scalable code following best practices
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Palette className="text-purple-400" size={24} />
              </div>
              <h4 className="text-lg font-semibold text-gray-100 mb-2">
                Modern Design
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Creating beautiful and intuitive user interfaces that users love
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="bg-gray-900/50 border border-gray-800 rounded-xl p-6 hover:border-green-500/50 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500/20 to-emerald-500/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <GitBranch className="text-green-400" size={24} />
              </div>
              <h4 className="text-lg font-semibold text-gray-100 mb-2">
                Continuous Learning
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                Always exploring new technologies and improving my skills
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Skills & Expertise
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A comprehensive overview of my technical skills and expertise
              across various domains
            </p>
          </motion.div>

          {/* New card-based layout for skills */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((category, index) => {
              const Icon = category.icon;
              return (
                <motion.div
                  key={category.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="group relative rounded-2xl border border-gray-800 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 overflow-hidden"
                >
                  {/* hover glow */}
                  <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10" />

                  <div className="relative p-6 flex flex-col gap-4 h-full">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-11 h-11 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center`}
                        >
                          <Icon className="text-white" size={22} />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold text-gray-100">
                            {category.title}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {category.skills.length} core skills
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mt-2">
                      {category.skills.map((skill) => (
                        <div
                          key={skill.name}
                          className="rounded-full border border-gray-800 bg-gray-900/60 px-3 py-1.5"
                        >
                          <span className="text-base font-medium text-gray-100">
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section
        id="experience"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Work Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A journey through my professional career and the projects
              I&apos;ve contributed to
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 transform md:-translate-x-1/2 z-10"></div>

                  <div
                    className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                      index % 2 === 0
                        ? "md:mr-auto md:pr-8"
                        : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-blue-400 mb-1">
                            {exp.title}
                          </h3>
                          <p className="text-lg text-gray-300 mb-2">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          {exp.period}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          {exp.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Briefcase size={16} />
                          {exp.type}
                        </div>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {exp.description.map((item, i) => (
                          <li
                            key={i}
                            className="text-gray-400 flex items-start gap-2"
                          >
                            <span className="text-blue-400 mt-1">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-800">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-xs text-gray-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section
        id="education"
        className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Education
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              My academic journey and continuous learning in technology
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`relative flex items-start ${
                    index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 transform md:-translate-x-1/2 z-10"></div>

                  <div
                    className={`w-full md:w-5/12 ml-16 md:ml-0 ${
                      index % 2 === 0
                        ? "md:mr-auto md:pr-8"
                        : "md:ml-auto md:pl-8"
                    }`}
                  >
                    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-xl font-semibold text-blue-400 mb-1">
                            {edu.degree}
                          </h3>
                          <p className="text-lg text-gray-300 mb-2">
                            {edu.institution}
                          </p>
                        </div>
                        <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                          <GraduationCap className="text-white" size={24} />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-4">
                        <div className="flex items-center gap-1">
                          <Calendar size={16} />
                          {edu.period}
                        </div>
                        <div className="flex items-center gap-1">
                          <MapPin size={16} />
                          {edu.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <GraduationCap size={16} />
                          {edu.type}
                        </div>
                      </div>

                      <ul className="space-y-2 mb-4">
                        {edu.description.map((item, i) => (
                          <li
                            key={i}
                            className="text-gray-400 flex items-start gap-2"
                          >
                            <span className="text-blue-400 mt-1">▹</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-800">
                        {edu.achievements.map((achievement) => (
                          <span
                            key={achievement}
                            className="px-3 py-1 bg-gray-800 border border-gray-700 rounded-lg text-xs text-gray-300"
                          >
                            {achievement}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section
        id="certificates"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Professional certifications and credentials validating my
              expertise
            </p>
          </motion.div>

          <div className="space-y-6">
            {certificates.map((cert, index) => {
              const accent =
                index % 3 === 0
                  ? "from-emerald-400 to-teal-400"
                  : index % 3 === 1
                    ? "from-sky-400 to-indigo-400"
                    : "from-amber-400 to-orange-400";
              const accentSoft =
                index % 3 === 0
                  ? "from-emerald-500/10 to-teal-500/10"
                  : index % 3 === 1
                    ? "from-sky-500/10 to-indigo-500/10"
                    : "from-amber-500/10 to-orange-500/10";

              return (
                <motion.div
                  key={cert.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                  className="group relative overflow-hidden rounded-2xl border border-gray-800 bg-gray-900/80 px-5 py-5 md:px-7 md:py-6 flex flex-col md:flex-row gap-6"
                >
                  {/* Accent bar and background glow */}
                  <div
                    className={`absolute inset-y-0 left-0 w-1 bg-gradient-to-b ${accent}`}
                  ></div>
                  <div
                    className={`pointer-events-none absolute -top-24 -right-32 w-64 h-64 bg-gradient-to-br ${accentSoft} rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  ></div>

                  {/* Left: Icon + basic info */}
                  <div className="relative z-10 flex flex-col items-start gap-4 md:w-1/3">
                    <div className="flex items-center gap-4">
                      <div
                        className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${accent} text-3xl shadow-lg shadow-black/40`}
                      >
                        {cert.icon}
                      </div>
                      <div>
                        <span className="inline-block rounded-full bg-gray-800/70 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gray-300">
                          {cert.category}
                        </span>
                        <p className="mt-2 text-sm font-medium text-gray-400">
                          {cert.issuer}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <Calendar size={14} />
                      <span>Issued {cert.date}</span>
                    </div>
                  </div>

                  {/* Middle: Title + description */}
                  <div className="relative z-10 flex-1 space-y-3">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg md:text-xl font-semibold text-gray-100">
                        {cert.title}
                      </h3>
                      <CheckCircle className="text-emerald-400" size={18} />
                    </div>
                    <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                      {cert.description}
                    </p>
                    {cert.credentialId && (
                      <p className="mt-2 text-xs text-gray-500">
                        <span className="font-semibold text-gray-400">ID:</span>{" "}
                        <span className="font-mono">{cert.credentialId}</span>
                      </p>
                    )}
                  </div>

                  {/* Right: Actions */}
                  <div className="relative z-10 flex flex-col justify-between gap-3 md:w-48">
                    <div className="flex flex-col gap-3">
                      <motion.button
                        onClick={() => {
                          setSelectedCert(cert);
                          setViewPdf(true);
                        }}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className={`flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r ${accent} px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-black/40`}
                      >
                        <Eye size={16} />
                        <span>View</span>
                      </motion.button>

                      {cert.verificationLink && (
                        <motion.a
                          href={cert.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.97 }}
                          className="flex items-center justify-center gap-2 rounded-lg border border-gray-700 bg-gray-900/80 px-4 py-2.5 text-sm font-medium text-gray-200 hover:border-gray-500 transition-colors"
                          title="Verify online"
                        >
                          <ExternalLink size={16} />
                          <span>Verify</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Certificate PDF Viewer Modal */}
        <AnimatePresence>
          {viewPdf && selectedCert && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  setViewPdf(false);
                  setTimeout(() => setSelectedCert(null), 300);
                }}
                className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              >
                {/* Modal */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: 20 }}
                  onClick={(e) => e.stopPropagation()}
                  // Make modal scrollable on small devices and keep header visible
                  className="relative w-full max-w-6xl max-h-[90vh] bg-gray-900 rounded-2xl border-2 border-gray-700 shadow-2xl overflow-y-auto flex flex-col"
                >
                  {/* Modal Header (sticky so controls remain visible on scroll/small screens) */}
                  <div className="sticky top-0 z-40 p-4 md:p-6 border-b border-gray-700 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="text-4xl">{selectedCert.icon}</div>
                      <div>
                        <h2 className="text-2xl font-bold text-white">
                          {selectedCert.title}
                        </h2>
                        <p className="text-blue-400 text-sm">
                          {selectedCert.issuer}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Download button */}
                      {selectedCert.certificatePdf && (
                        <motion.a
                          href={selectedCert.certificatePdf}
                          download
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="mt-6 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors"
                        >
                          <Download size={18} />
                          <span>Download</span>
                        </motion.a>
                      )}

                      {/* Close button (kept in header) */}
                    </div>

                    {/* Extra floating close button for very small screens */}
                    <motion.button
                      onClick={() => {
                        setViewPdf(false);
                        setTimeout(() => setSelectedCert(null), 300);
                      }}
                      whileHover={{ scale: 1.05 }}
                      className="absolute right-3 top-0 w-10 h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors z-50 md:hidden"
                      aria-label="Close PDF viewer"
                    >
                      <X size={18} />
                    </motion.button>
                  </div>

                  {/* PDF/Image Viewer - constrain height so header/footer remain visible on small screens */}
                  <div className="flex-1 overflow-auto bg-gray-800 p-4">
                    {selectedCert.certificatePdf ? (
                      <Image
                        src={selectedCert.certificatePdf}
                        alt={`Certificate: ${selectedCert.title}`}
                        className="w-full h-auto max-h-[75vh] rounded-lg border border-gray-700 object-contain"
                        onError={(e) => {
                          console.error("Error loading Image:", e);
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="w-full h-full min-h-[300px] rounded-lg border border-gray-700 bg-gray-900 flex flex-col items-center justify-center p-8">
                        <FileText className="text-gray-500 mb-4" size={64} />
                        <p className="text-gray-400 text-center mb-2">
                          Certificate Image not available
                        </p>
                        <p className="text-gray-500 text-sm text-center">
                          Please add the certificate Image to the
                          public/certificates folder
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Modal Footer */}
                  <div className="p-6 border-t border-gray-700 bg-gray-900/50">
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Calendar size={16} />
                          <span>Issued: {selectedCert.date}</span>
                        </div>
                        {selectedCert.credentialId && (
                          <div className="flex items-center gap-2">
                            <Award size={16} />
                            <span className="font-mono">
                              {selectedCert.credentialId}
                            </span>
                          </div>
                        )}
                      </div>
                      {selectedCert.verificationLink && (
                        <a
                          href={selectedCert.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
                        >
                          <ExternalLink size={16} />
                          <span>Verify Online</span>
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="py-20 px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A collection of projects I&apos;ve built, showcasing my skills and
              passion for creating innovative solutions
            </p>
          </motion.div>

          <div className="space-y-12">
            {projects.map((project, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className={`group relative flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 items-center`}
                >
                  {/* Image Section */}
                  <div className="w-full lg:w-1/2 relative">
                    <div className="relative rounded-2xl overflow-hidden border border-gray-800 bg-gradient-to-br from-gray-900 to-gray-950 shadow-2xl group-hover:shadow-blue-500/20 transition-all duration-500">
                      <div className="aspect-video relative overflow-hidden">
                        {project.imgpho ? (
                          <Image
                            src={project.imgpho}
                            alt={`${project.title} screenshot`}
                            fill
                            className="object-cover group-hover:scale-110 transition-transform duration-700"
                            draggable={false}
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500/10 to-purple-500/10">
                            <span className="text-8xl">📦</span>
                          </div>
                        )}

                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      </div>

                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-4 right-4 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-xs font-bold text-white shadow-lg flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></span>
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Decorative gradient blob */}
                    <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>

                  {/* Content Section */}
                  <div className="w-full lg:w-1/2 space-y-6">
                    <div>
                      <h3 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent group-hover:from-blue-300 group-hover:via-purple-300 group-hover:to-pink-300 transition-all duration-300">
                        {project.title}
                      </h3>

                      {Array.isArray(project.description) ? (
                        <ul className="space-y-3 mb-6">
                          {project.description.map((item, i) => (
                            <li
                              key={i}
                              className="text-gray-300 flex items-start gap-3 text-base leading-relaxed"
                            >
                              <span className="text-blue-400 mt-1.5 flex-shrink-0">
                                ▸
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <p className="text-gray-300 mb-6 text-base leading-relaxed">
                          {project.description}
                        </p>
                      )}
                    </div>

                    {/* Technologies */}
                    <div>
                      <p className="text-sm text-gray-500 mb-3 font-medium uppercase tracking-wider">
                        Technologies Used
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 bg-gray-800/50 border border-gray-700/50 rounded-lg text-sm text-gray-300 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all duration-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-4 pt-4">
                      {project.github && (
                        <motion.a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gray-800 border border-gray-700 rounded-lg text-gray-300 hover:text-white hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-200 group/btn"
                        >
                          <Github
                            size={18}
                            className="group-hover/btn:rotate-12 transition-transform duration-200"
                          />
                          <span className="font-medium">View Code</span>
                        </motion.a>
                      )}
                      {project.live && (
                        <motion.a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg text-white font-medium transition-all duration-200 shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 group/btn"
                        >
                          <ExternalLink
                            size={18}
                            className="group-hover/btn:translate-x-1 transition-transform duration-200"
                          />
                          <span>Live Demo</span>
                        </motion.a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-900/50 scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Get In Touch
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? I&apos;d love to
              hear from you. Let&apos;s create something amazing together!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-blue-400">
                  Contact Information
                </h3>
                <p className="text-gray-400 mb-8">
                  Feel free to reach out through any of these channels. I
                  typically respond within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 flex items-center justify-center flex-shrink-0">
                    <Mail className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Email</h4>
                    <a
                      href="mailto:praveensuthar2606@gmail.com"
                      className="text-gray-400 hover:text-blue-400 transition-colors"
                    >
                      praveensuthar2606@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center flex-shrink-0">
                    <Phone className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Phone</h4>
                    <a
                      href="tel:+917014874077"
                      className="text-gray-400 hover:text-purple-400 transition-colors"
                    >
                      +91 7014874077
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-white" size={20} />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold mb-1">Location</h4>
                    <p className="text-gray-400">Ahmedabad, Gujrat, India</p>
                  </div>
                </div>
              </div>

              <div className="pt-8 border-t border-gray-800">
                <h4 className="text-lg font-semibold mb-4">Follow Me</h4>
                <div className="flex gap-4">
                  <Link
                    href="https://github.com/Praveensuthar12"
                    target="_blank"
                    className="w-12 h-12 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition-all"
                  >
                    <Github size={20} />
                  </Link>
                  <Link
                    href="https://www.linkedin.com/in/praveensuthar26/"
                    target="_blank"
                    className="w-12 h-12 rounded-lg bg-gray-800 border border-gray-700 flex items-center justify-center hover:border-blue-500 hover:text-blue-400 transition-all"
                  >
                    <Linkedin size={20} />
                  </Link>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <form
                onSubmit={handleSubmit}
                className="bg-gray-900 border border-gray-800 rounded-xl p-8 space-y-6"
              >
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-500/20 border border-green-500/50 rounded-lg text-green-400"
                  >
                    Thank you! Opening WhatsApp to send your message...
                  </motion.div>
                )}

                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Your Name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 rounded-lg font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    "Sending..."
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Resume PDF Viewer Modal */}
      <AnimatePresence>
        {viewResume && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black"
          >
            {/* Header */}
            <div className="absolute top-0 left-0 right-0 z-50 flex items-center justify-end gap-3 p-4 bg-black/70 backdrop-blur">
              {/* Download (always links to PDF) */}
              <a
                href="/resume/resume.pdf"
                download
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
              >
                Download
              </a>

              {/* Close */}
              <button
                onClick={() => setViewResume(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
              >
                Close
              </button>
            </div>

            {/* Content: show a mobile-friendly Image on small screens, otherwise render the PDF object */}
            {isMobileView ? (
              <div className="w-full h-full flex items-center justify-center p-4">
                <div className="w-full max-w-lg mx-auto">
                  <Image
                    src="/resumemobile.png"
                    alt="Resume"
                    className="w-full h-auto max-h-[90vh] object-contain rounded-lg shadow-lg"
                    draggable={false}
                  />
                </div>
              </div>
            ) : (
              <object
                data="/resume/resume.pdf"
                type="application/pdf"
                className="w-full h-full"
              >
                <p className="text-white text-center mt-20">
                  PDF not supported.
                  <a
                    href="/resume/resume.pdf"
                    className="text-blue-400 underline ml-1"
                  >
                    Download
                  </a>
                </p>
              </object>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* footer */}
      <footer className="w-full py-4 text-center text-sm text-gray-400 border-t border-gray-800 bg-gray-950">
        © {new Date().getFullYear()} Designed & Developed by me
      </footer>
    </div>
  );
}
