"use client";
import { motion } from "framer-motion";

export default function AboutMe() {
  return (
    <section id="about" className="scroll-mt-32">
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl font-bold mb-6">About Me</h2>
        <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
          <p>
            Computer Science student passionate about building scalable web
            applications and developer tools. I enjoy solving real-world
            problems through clean architecture and intuitive user experiences.
          </p>
          <p>
            My journey started with automation scripts and has evolved into
            building full-scale, AI-integrated platforms and real-time systems.
            I focus not just on writing code, but on creating solutions that are
            robust, maintainable, and visually striking.
          </p>
          <div className="pt-4 border-t border-gray-200 dark:border-gray-800">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
              Currently learning & exploring:
            </h3>
            <ul className="grid grid-cols-2 gap-3 font-medium">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>{" "}
                System Design
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>{" "}
                Advanced Next.js Patterns
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div> AI
                Integration
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-pink-500"></div>{" "}
                Cloud Architecture
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
