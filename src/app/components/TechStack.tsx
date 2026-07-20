"use client";
import { motion } from "framer-motion";

const techStack = [
  "React", "Next.js", "TypeScript", "Node.js", "Express",
  "MongoDB", "PostgreSQL", "Redis", "Docker", "AWS", "Git"
];

export default function TechStack() {
  return (
    <section className="py-10 border-y border-gray-200 dark:border-gray-800 flex overflow-hidden bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
      <motion.div 
        className="flex gap-12 items-center whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
      >
        {[...techStack, ...techStack].map((tech, i) => (
          <div key={i} className="text-xl md:text-2xl font-bold text-gray-400 hover:text-blue-500 transition-colors cursor-default">
            {tech}
          </div>
        ))}
      </motion.div>
    </section>
  );
}
