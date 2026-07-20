"use client";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "Tailwind", "TypeScript"],
    color: "from-blue-500/20 to-cyan-500/20"
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "PostgreSQL", "MongoDB"],
    color: "from-purple-500/20 to-pink-500/20"
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "Linux", "AWS"],
    color: "from-emerald-500/20 to-teal-500/20"
  }
];

export default function Skills() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-10 flex items-center gap-4">
        Skills
        <div className="h-[1px] flex-1 bg-gray-200 dark:bg-gray-800"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {skills.map((skillGroup, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`card rounded-2xl p-8 border border-gray-200 dark:border-gray-800 bg-gradient-to-br ${skillGroup.color} hover:shadow-xl transition-shadow`}
          >
            <h3 className="text-xl font-bold mb-6 text-gray-900 dark:text-white">{skillGroup.category}</h3>
            <div className="flex flex-col gap-3">
              {skillGroup.items.map((skill, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-current opacity-50"></div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
