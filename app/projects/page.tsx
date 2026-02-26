"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github, Code, Globe } from "lucide-react";

const projects = [
  {
    title: "Note Pad",
    description: [
      "Developed a Notepad web application with functionality to add, edit, delete, and view notes in real time.",
      "Implemented a clean and responsive UI for easy note management and better user experience.",
      "Designed the app to efficiently handle CRUD operations, allowing users to organize and update notes seamlessly.",
    ],
    image: "",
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
    image: "📋",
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
    image: "🌤️",
    technologies: [
      "Html",
      "Css",
      "JavaScript",
      "OpenWeather API",
      "Tailwind CSS",
    ],
    github: "https://github.com",
    live: "https://example.com",
    featured: false,
  },
  {
    title: "Loan Calculator",
    description:
      "A simple and responsive Loan Calculator built using HTML, CSS, and JavaScript. This tool helps users quickly calculate monthly EMI payments.",
    image: "📊",
    technologies: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/Praveensuthar12/Loan-Calculate",
    live: "https://praveensuthar12.github.io/Loan-Calculate/",
    featured: false,
  },
  {
    title: "Shopper",
    description: [
      "Shopper is your one-stop online clothing store offering trendy fashion, premium quality, and affordable styles for men and women.",
      "Shop the latest outfits, accessories, and more!",
    ],
    image: "💪",
    technologies: ["HTML", "CSS", "JavaScript", "React JS"],
    github: "https://github.com/Praveensuthar12/shopper",
    live: "https://shopper-orcin-nine.vercel.app/",
    featured: false,
  },
  {
    title: "Random Joke",
    description:
      "The Random Joke Generator is a fun and interactive web project built using HTML, CSS, and JavaScript that fetches and displays a random joke from a public joke API every time a user clicks a button.",
    image: "🍳",
    technologies: ["JavaScript", "HTML", "CSS", "API"],
    github: "https://github.com/Praveensuthar12/Random-Joke",
    live: "https://praveensuthar12.github.io/Random-Joke/",
    featured: false,
  },
  {
    title: "Furniture Website",
    description: [
      "We are a modern furniture brand dedicated to helping you create a home you love.",
      " Our mission is to provide high-quality, beautifully designed furniture that fits every lifestyle and budget.",
    ],
    image: "🍳",
    technologies: ["HTML", "CSS", "JavaScript", "React JS", "Bootstrap"],
    github: "https://github.com/Praveensuthar12/Furniture-web-page/",
    live: "https://praveensuthar12.github.io/Furniture-web-page/",
    featured: false,
  },
];

export default function Projects() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Featured Projects
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A collection of projects I&apos;ve built, showcasing my skills and
            passion for creating innovative solutions
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`group relative bg-gray-900 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-all duration-300 ${
                project.featured ? "lg:col-span-2 lg:row-span-2" : ""
              }`}
            >
              {/* Project Image/Icon */}
              <div
                className={`${
                  project.featured ? "h-64" : "h-48"
                } bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center text-6xl`}
              >
                {project.image}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-semibold text-blue-400 group-hover:text-blue-300 transition-colors">
                    {project.title}
                  </h3>
                  {project.featured && (
                    <span className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded">
                      Featured
                    </span>
                  )}
                </div>

                {Array.isArray(project.description) ? (
                  <ul
                    className={`space-y-2 mb-4 ${project.featured ? "text-base" : "text-sm"}`}
                  >
                    {project.description.map((item, i) => (
                      <li
                        key={i}
                        className="text-gray-400 flex items-start gap-2"
                      >
                        <span className="text-blue-400 mt-1">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p
                    className={`text-gray-400 mb-4 ${
                      project.featured ? "text-base" : "text-sm"
                    }`}
                  >
                    {project.description}
                  </p>
                )}

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-800 border border-gray-700 rounded text-xs text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors"
                  >
                    <Github size={18} />
                    <span className="text-sm">Code</span>
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <ExternalLink size={18} />
                    <span className="text-sm">Live Demo</span>
                  </a>
                </div>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 to-purple-500/0 group-hover:from-blue-500/5 group-hover:to-purple-500/5 transition-all duration-300 pointer-events-none"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
