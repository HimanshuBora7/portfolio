"use client";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import Link from "next/link";

function GithubIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

function LinkedinIcon({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-20 border-t border-gray-200 dark:border-gray-800 scroll-mt-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-2xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
          Let&apos;s Build Something Great
        </h2>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-12">
          I&apos;m currently looking for internship opportunities. My inbox is
          always open. Whether you have a question or just want to say hi,
          I&apos;ll try my best to get back to you!
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="mailto:himanshu.bora2505@mail.com">
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-xl font-medium transition-all shadow-lg hover:-translate-y-1 w-full sm:w-auto justify-center">
              <Mail size={20} />
              Say Hello
            </button>
          </Link>

          <div className="flex gap-4">
            <Link
              href="https://www.linkedin.com/in/himanshubora"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="flex items-center justify-center w-14 h-14 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl transition-all hover:bg-gray-50 dark:hover:bg-gray-700 hover:-translate-y-1">
                <LinkedinIcon size={24} />
              </button>
            </Link>
            <Link
              href="https://github.com/HimanshuBora7"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="flex items-center justify-center w-14 h-14 bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-xl transition-all hover:bg-gray-50 dark:hover:bg-gray-700 hover:-translate-y-1">
                <GithubIcon size={24} />
              </button>
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="mt-32 text-center text-gray-500 text-sm">
        <p>Built with Next.js, Tailwind CSS, and Framer Motion.</p>
        <p className="mt-1">
          &copy; {new Date().getFullYear()} Himanshu Bora. All rights reserved.
        </p>
      </div>
    </section>
  );
}
