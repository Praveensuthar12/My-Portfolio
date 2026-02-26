"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";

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
    achievements: ["Grade: 65.40%", "RBSE Board Examination Completion"],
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
    achievements: ["Grade: 70.50%", "RBSE Board Examination Completion"],
  },
];

export default function Education() {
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
            Education
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            My academic journey and continuous learning in technology
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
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
    </div>
  );
}
