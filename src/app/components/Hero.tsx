"use client";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import Link from "next/link";
import CodeEditor from "./CodeEditor";

function GithubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="pt-32 pb-16 min-h-[85vh] flex flex-col justify-center relative">
      <div className="absolute top-1/4 right-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
      <div
        className="absolute bottom-1/4 left-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl -z-10 animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="grid lg:grid-cols-2 items-center gap-16">
        {/* LEFT — Text Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-gray-500 font-lg mb-4 flex items-center gap-2">
            Hi, I&apos;m Himanshu{" "}
            <span className="text-2xl animate-bounce">👋</span>
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Designing & Building <br />{" "}
            <span className="text-gradient">Web Applications.</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl leading-relaxed">
            Final-year B.Tech Computer Science student passionate about,{" "}
            <br className="hidden md:block" />
            building responsive, high-performance web applications with modern
            technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link href="#projects">
              <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-1">
                View Projects <ArrowRight size={18} />
              </button>
            </Link>
            <a href="/resume.pdf" download="Himanshu_Resume.pdf">
              <button className="flex items-center gap-2 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 px-6 py-3 rounded-xl font-medium transition-all hover:bg-gray-50 dark:hover:bg-gray-700 hover:-translate-y-1">
                Resume <Download size={18} />
              </button>
            </a>
            <Link
              href="https://github.com/HimanshuBora7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-xl font-medium transition-all hover:bg-gray-800 hover:-translate-y-1 shadow-lg">
                GitHub <GithubIcon size={18} />
              </button>
            </Link>
          </div>
        </motion.div>

        {/* RIGHT — Code Editor */}
        <CodeEditor />
      </div>
    </section>
  );
}
