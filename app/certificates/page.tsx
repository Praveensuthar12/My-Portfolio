"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Award,
  Calendar,
  ExternalLink,
  CheckCircle,
  X,
  FileText,
  Download,
  Eye,
  Sparkles,
} from "lucide-react";
import Image from "next/image";
import { useState, useMemo } from "react";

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
    title: "Full Stack Development",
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
  {
    title: "MongoDB Certified Developer",
    issuer: "MongoDB University",
    date: "2021",
    credentialId: "MDB-DEV-2021",
    description:
      "Expert-level knowledge in MongoDB database design and optimization",
    verificationLink: "https://university.mongodb.com",
    category: "Database",
    icon: "🍃",
    certificatePdf: "/certificates/mongodb-certificate.pdf",
    color: "from-green-500 to-teal-500",
  },
];

const categories = [
  "All",
  ...Array.from(new Set(certificates.map((c) => c.category))),
];

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState<
    (typeof certificates)[0] | null
  >(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [viewPdf, setViewPdf] = useState(false);

  const filteredCertificates = useMemo(() => {
    if (activeCategory === "All") return certificates;
    return certificates.filter((cert) => cert.category === activeCategory);
  }, [activeCategory]);

  const handleViewCertificate = (cert: (typeof certificates)[0]) => {
    setSelectedCert(cert);
    setViewPdf(true);
  };

  const closePdfViewer = () => {
    setViewPdf(false);
    setTimeout(() => setSelectedCert(null), 300);
  };

  const isImageFile = (filePath: string) => {
    const imageExtensions = [".png", ".jpg", ".jpeg", ".gif", ".webp", ".svg"];
    return imageExtensions.some((ext) => filePath.toLowerCase().endsWith(ext));
  };

  return (
    <div className="pt-24 pb-20 px-4 sm:px-6 lg:px-8 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-6"
          >
            <div className="relative">
              <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-purple-500/50">
                <Award className="text-white" size={40} />
              </div>
              <div className="absolute inset-0 bg-purple-500/20 blur-2xl rounded-full -z-10"></div>
            </div>
          </motion.div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              My Certifications
            </span>
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-8"></div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Professional certifications and credentials that showcase my
            expertise and continuous learning
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              onClick={() => setActiveCategory(category)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "text-white bg-gradient-to-r from-blue-500 to-purple-600 shadow-lg shadow-purple-500/50"
                  : "text-gray-400 bg-gray-900/50 border border-gray-800 hover:border-gray-700 hover:text-white"
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Certificate Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="wait">
            {filteredCertificates.map((cert, index) => (
              <motion.div
                key={`${cert.title}-${activeCategory}`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative"
              >
                <div
                  className={`relative h-full rounded-2xl overflow-hidden bg-gradient-to-br ${cert.color} p-[2px] transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/30`}
                >
                  <div className="relative h-full bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-2xl p-6 flex flex-col">
                    {/* Decorative gradient overlay */}
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${cert.color} opacity-10 rounded-full blur-3xl`}
                    ></div>

                    {/* Badge icon */}
                    <div className="relative mb-4 flex items-start justify-between">
                      <motion.div
                        whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                        transition={{ duration: 0.5 }}
                        className="text-5xl"
                      >
                        {cert.icon}
                      </motion.div>
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                        <CheckCircle className="text-white" size={20} />
                      </div>
                    </div>

                    {/* Category badge */}
                    <div className="mb-4">
                      <span
                        className={`inline-block px-3 py-1 text-xs font-bold bg-gradient-to-r ${cert.color} text-white rounded-full`}
                      >
                        {cert.category}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                      {cert.title}
                    </h3>

                    {/* Issuer */}
                    <p className="text-blue-400 font-medium text-sm mb-4">
                      {cert.issuer}
                    </p>

                    {/* Date */}
                    <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                      <Calendar size={14} />
                      <span>{cert.date}</span>
                    </div>

                    {/* Description */}
                    <p className="text-gray-300 text-sm mb-6 line-clamp-2 flex-grow">
                      {cert.description}
                    </p>

                    {/* Action buttons */}
                    <div className="flex gap-3 mt-auto pt-4 border-t border-gray-700/50">
                      <motion.button
                        onClick={() => handleViewCertificate(cert)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white font-semibold rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        <Eye size={18} />
                        <span>View Certificate</span>
                      </motion.button>

                      {cert.verificationLink && (
                        <motion.a
                          href={cert.verificationLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-3 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg transition-colors border border-gray-700"
                          title="Verify online"
                        >
                          <ExternalLink size={18} />
                        </motion.a>
                      )}
                    </div>

                    {/* Hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 rounded-2xl transition-all duration-500 opacity-0 group-hover:opacity-100 pointer-events-none"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {[
            { label: "Total Certificates", value: certificates.length },
            { label: "Categories", value: categories.length - 1 },
            {
              label: "Web Development",
              value: certificates.filter(
                (c) => c.category === "Web Development",
              ).length,
            },
            { label: "Years Active", value: "4+" },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/50 border border-gray-800"
            >
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* PDF Viewer Modal */}
      <AnimatePresence>
        {viewPdf && selectedCert && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closePdfViewer}
              className="fixed inset-0 bg-black/95 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-6xl h-[95vh] sm:h-[90vh] bg-gray-900 rounded-lg sm:rounded-2xl border-2 border-gray-700 shadow-2xl overflow-hidden flex flex-col"
              >
                {/* Modal Header */}
                <div
                  className={`relative p-3 sm:p-4 md:p-6 border-b border-gray-700 bg-gradient-to-r ${selectedCert.color} bg-opacity-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4`}
                >
                  <div className="flex items-center gap-2 sm:gap-4 flex-1 min-w-0">
                    <div className="text-2xl sm:text-3xl md:text-4xl flex-shrink-0">
                      {selectedCert.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-white truncate">
                        {selectedCert.title}
                      </h2>
                      <p className="text-blue-400 text-xs sm:text-sm truncate">
                        {selectedCert.issuer}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 w-full sm:w-auto justify-end">
                    {/* Download button - only show if PDF exists */}
                    {selectedCert.certificatePdf && (
                      <motion.a
                        href={selectedCert.certificatePdf}
                        download
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="px-2 sm:px-3 md:px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-1 sm:gap-2 transition-colors text-xs sm:text-sm"
                      >
                        <Download
                          size={16}
                          className="sm:w-[18px] sm:h-[18px]"
                        />
                        <span className="hidden sm:inline">Download</span>
                      </motion.a>
                    )}

                    {/* Close button */}
                    <motion.button
                      onClick={closePdfViewer}
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-white transition-colors flex-shrink-0"
                      aria-label="Close PDF viewer"
                    >
                      <X size={18} className="sm:w-5 sm:h-5" />
                    </motion.button>
                  </div>
                </div>

                {/* Certificate Viewer */}
                <div className="flex-1 overflow-hidden bg-gray-800 p-2 sm:p-3 md:p-4">
                  {selectedCert.certificatePdf ? (
                    isImageFile(selectedCert.certificatePdf) ? (
                      <div className="w-full h-full min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[600px] flex items-center justify-center overflow-hidden">
                        <Image
                          src={selectedCert.certificatePdf}
                          alt={`Certificate: ${selectedCert.title}`}
                          className="rounded-md sm:rounded-lg border border-gray-700 shadow-2xl max-w-full max-h-full w-auto h-auto object-contain"
                          onError={(e) => {
                            console.error("Error loading image:", e);
                            const target = e.target as HTMLImageElement;
                            target.style.display = "none";
                          }}
                        />
                      </div>
                    ) : (
                      <iframe
                        src={selectedCert.certificatePdf}
                        className="w-full h-full min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[600px] rounded-md sm:rounded-lg border border-gray-700"
                        title={`Certificate: ${selectedCert.title}`}
                        onError={(e) => {
                          console.error("Error loading PDF:", e);
                        }}
                      />
                    )
                  ) : (
                    <div className="w-full h-full min-h-[300px] sm:min-h-[400px] md:min-h-[500px] lg:min-h-[600px] rounded-md sm:rounded-lg border border-gray-700 bg-gray-900 flex flex-col items-center justify-center p-4 sm:p-6 md:p-8">
                      <FileText
                        className="text-gray-500 mb-4 w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20"
                        size={64}
                      />
                      <p className="text-gray-400 text-center mb-2 text-sm sm:text-base">
                        Certificate not available
                      </p>
                      <p className="text-gray-500 text-xs sm:text-sm text-center">
                        Please add the certificate file to the
                        public/certificates folder
                      </p>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="p-3 sm:p-4 md:p-6 border-t border-gray-700 bg-gray-900/50">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-xs sm:text-sm text-gray-400">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
                      <div className="flex items-center gap-2">
                        <Calendar size={14} className="sm:w-4 sm:h-4" />
                        <span>Issued: {selectedCert.date}</span>
                      </div>
                      {selectedCert.credentialId && (
                        <div className="flex items-center gap-2">
                          <Award size={14} className="sm:w-4 sm:h-4" />
                          <span className="font-mono text-xs sm:text-sm break-all">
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
                        className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-xs sm:text-sm"
                      >
                        <ExternalLink size={14} className="sm:w-4 sm:h-4" />
                        <span className="whitespace-nowrap">Verify Online</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
