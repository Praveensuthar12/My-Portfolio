"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, ExternalLink } from "lucide-react";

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

export default function Experience() {
  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            Work Experience
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A journey through my professional career and the projects I&apos;ve
            contributed to
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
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
                {/* Timeline dot */}
                <div className="absolute left-8 md:left-1/2 w-4 h-4 bg-blue-500 rounded-full border-4 border-gray-900 transform md:-translate-x-1/2 z-10"></div>

                {/* Content card */}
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
    </div>
  );
}
