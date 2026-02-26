"use client";

import { motion } from "framer-motion";
import { Code, Database, Cloud, Palette, GitBranch } from "lucide-react";

const skillCategories = [
  {
    title: "Frontend Development",
    icon: Code,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "HTML" },
      { name: "CSS", level: 80 },
      { name: "Tailwind CSS", level: 80 },
      { name: "JavaScript", level: 80 },
      { name: "React", level: 70 },
      { name: "Next.js", level: 55 },
    ],
  },
  {
    title: "Backend Development",
    icon: Database,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "Node.js", level: 65 },
      { name: "Express", level: 70 },
    ],
  },
  {
    title: "Database & Cloud",
    icon: Cloud,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "AWS", level: 70 },
      { name: "Docker", level: 75 },
    ],
  },
  {
    title: "Design & Tools",
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    skills: [
      { name: "Vs Code", level: 85 },
      { name: "Post Man", level: 80 },
      { name: "Cursor", level: 75 },
    ],
  },
  {
    title: "DevOps & Tools",
    icon: GitBranch,
    color: "from-indigo-500 to-blue-500",
    skills: [
      { name: "Git", level: 80 },
      { name: "CI/CD", level: 70 },
      { name: "Linux", level: 50 },
      { name: "Kubernetes", level: 65 },
    ],
  },
  {
    title: "Mern Stack",
    icon: Cloud,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "MongoDB", level: 80 },
      { name: "Express.js", level: 82 },
      { name: "React.js", level: 80 },
      { name: "Node.js", level: 78 },
    ],
  },
];

export default function Skills() {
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
            Skills & Expertise
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and expertise across
            various domains
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-gray-700 transition-all duration-300"
              >
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-r ${category.color} flex items-center justify-center mb-4`}
                >
                  <Icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-semibold mb-6">{category.title}</h3>
                <div className="space-y-4">
                  {category.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-gray-300">{skill.name}</span>
                        <span className="text-gray-500 text-sm">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-gray-800 rounded-full h-2">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
                          className={`h-2 rounded-full bg-gradient-to-r ${category.color}`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 bg-gradient-to-r from-gray-900 to-gray-800 border border-gray-700 rounded-xl p-8"
        >
          <h3 className="text-2xl font-semibold mb-6 text-center">
            Additional Technologies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              "HTML5",
              "CSS3",
              "SASS",
              "Webpack",
              "Vite",
              "Jest",
              "Cypress",
              "Firebase",
              "Supabase",
              "Prisma",
              "Mongoose",
              "Redux",
              "Zustand",
              "Three.js",
            ].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-sm hover:border-blue-500 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
