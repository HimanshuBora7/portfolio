"use client";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

const experiences = [
  {
    year: "2026",
    role: "Summer Intern @ island wizard ",
    description:
      "Developed full-stack web applications and completed mentor-assigned projects to strengthen practical software engineering skills.",
    active: true,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="scroll-mt-32">
      <h2 className="text-3xl font-bold mb-12 flex items-center gap-4">
        Experience
        <div className="h-[1px] flex-1 bg-gray-200 dark:bg-gray-800"></div>
      </h2>

      <div className="max-w-2xl mx-auto">
        {experiences.map((exp, idx) => (
          <div key={idx} className="relative">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col md:flex-row gap-4 md:gap-12 items-start md:items-center p-6 rounded-2xl transition-colors ${exp.active ? "bg-white dark:bg-gray-800 shadow-xl border border-gray-200 dark:border-gray-700" : "hover:bg-gray-50 dark:hover:bg-gray-800/50"}`}
            >
              <div
                className={`text-xl font-bold font-mono ${exp.active ? "text-blue-600 dark:text-blue-400" : "text-gray-400"}`}
              >
                {exp.year}
              </div>
              <div>
                <h3 className="text-xl font-bold mb-1">{exp.role}</h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {exp.description}
                </p>
              </div>
            </motion.div>

            {idx < experiences.length - 1 && (
              <div className="flex justify-center py-4">
                <ArrowDown
                  className="text-gray-300 dark:text-gray-700"
                  size={24}
                />
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
