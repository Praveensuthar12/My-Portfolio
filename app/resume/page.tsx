"use client";

import { useRouter } from "next/navigation";
import { FileText, Download, X } from "lucide-react";

export default function ResumePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      <div className="sticky top-0 z-40 p-4 md:p-6 border-b border-gray-700 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
            <FileText className="text-white" size={24} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Resume</h2>
            <p className="text-blue-400 text-sm">Praveen Suthar</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/resume/resume.pdf"
            download
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <Download size={18} />
            <span>Download</span>
          </a>

          <button
            onClick={() => router.back()}
            className="px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white rounded-lg flex items-center gap-2 transition-colors"
          >
            <X size={18} />
            <span>Cancel</span>
          </button>
        </div>
      </div>

      <div className="flex-1 p-4">
        <iframe
          src="/resume/resume.pdf"
          className="w-full h-[calc(100vh-88px)] rounded-lg border border-gray-700"
          title="Resume PDF"
        />
      </div>
    </div>
  );
}
