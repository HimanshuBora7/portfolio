"use client";
import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import Link from "next/link";

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
    </svg>
  );
}

const projects = [
  {
    title: "Campus Connect",
    description: "Marketplace & forum for uni students",
    tech: ["React", "Next.js", "Supabase", "JS"],
    links: {
      demo: "https://ditconnect.vercel.app/",
      github: "https://github.com/HimanshuBora7/project-nova",
      caseStudy: undefined,
    },
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  {
    title: "Sentinal Node",
    description: "News aggregation platform filtered by AI",
    tech: ["Playright", "OpenAI", "react", "JS"],
    links: {
      demo: undefined,
      github: "https://github.com/HimanshuBora7/SentinelNode",
      caseStudy: undefined,
    },
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "Distributed Chat",
    description: "Broadcast server, Multiple clients, select()",
    tech: ["C", "Sockets", "Linux"],
    links: {
      demo: undefined,
      github: "https://github.com/HimanshuBora7/CLIBasedChatApplication",
      caseStudy: undefined,
    },
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "AttendX",
    description:
      "Attendance Dashboard.\nA web application to view student attendance data from the IMS NSIT portal",
    tech: ["Python", "React", "Flask"],
    links: {
      demo: undefined,
      github: "https://github.com/HimanshuBora7/AttendX",
      caseStudy: undefined,
    },
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "DeutschVani Website",
    description:
      "Designed and developed a responsive landing website, featuring modern UI, optimized performance, and seamless lead generation through integrated contact forms.",
    tech: [
      "Next.js 16",
      "TypeScript",
      "JavaScript",
      "Tailwind CSS",
      "Formspree",
      "Vercel",
    ],
    links: {
      demo: "https://www.deutschvani.com/",
      github: "https://github.com/HimanshuBora7/deutschvani-web", // Private if applicable
      caseStudy: undefined,
    },
    gradient: "from-purple-500/20 to-pink-500/20",
  },
];

export default function FeaturedProjects() {
  return (
    <section id="projects" className="scroll-mt-32">
      <h2 className="text-3xl font-bold mb-10 flex items-center gap-4">
        Projects
        <div className="h-[1px] flex-1 bg-gray-200 dark:bg-gray-800"></div>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className={`card group rounded-2xl p-6 border border-gray-200 dark:border-gray-800 transition-all hover:shadow-xl hover:-translate-y-2 relative overflow-hidden bg-gradient-to-br ${project.gradient}`}
          >
            <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight className="text-gray-400" />
            </div>

            <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 min-h-[48px] whitespace-pre-line">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  className="text-xs font-medium px-3 py-1 bg-white/50 dark:bg-gray-800/50 rounded-full border border-gray-200 dark:border-gray-700"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 mt-auto">
              {project.links.demo && (
                <Link
                  href={project.links.demo}
                  className="flex items-center gap-1 text-sm font-medium hover:text-blue-600 transition-colors"
                >
                  <ExternalLink size={16} /> Live Demo
                </Link>
              )}
              {project.links.github && (
                <Link
                  href={project.links.github}
                  className="flex items-center gap-1 text-sm font-medium hover:text-blue-600 transition-colors"
                >
                  <GithubIcon size={16} /> GitHub
                </Link>
              )}
              {project.links.caseStudy && (
                <Link
                  href={project.links.caseStudy}
                  className="flex items-center gap-1 text-sm font-medium hover:text-blue-600 transition-colors ml-auto"
                >
                  Case Study <ArrowUpRight size={14} />
                </Link>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
