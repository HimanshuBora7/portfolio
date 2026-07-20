// "use client";
// import { motion } from "framer-motion";
// import { ArrowRight, FileText } from "lucide-react";
// import Link from "next/link";

// const posts = [
//   {
//     title: "Building Socket Servers in C",
//     date: "Aug 12, 2026",
//     readTime: "5 min read"
//   },
//   {
//     title: "Next.js Authentication Pattern",
//     date: "Jul 28, 2026",
//     readTime: "8 min read"
//   },
//   {
//     title: "Docker for Beginners",
//     date: "Jun 15, 2026",
//     readTime: "6 min read"
//   },
//   {
//     title: "Linux Networking Basics",
//     date: "May 30, 2026",
//     readTime: "4 min read"
//   }
// ];

// export default function Blog() {
//   return (
//     <section>
//       <div className="flex justify-between items-end mb-10">
//         <h2 className="text-3xl font-bold flex items-center gap-4">
//           Recent Articles
//         </h2>
//         <Link href="#" className="hidden sm:flex items-center gap-2 text-blue-600 font-medium hover:underline">
//           View all posts <ArrowRight size={16} />
//         </Link>
//       </div>

//       <div className="grid md:grid-cols-2 gap-6">
//         {posts.map((post, idx) => (
//           <motion.div
//             key={idx}
//             initial={{ opacity: 0, y: 10 }}
//             whileInView={{ opacity: 1, y: 0 }}
//             viewport={{ once: true }}
//             transition={{ delay: idx * 0.1 }}
//           >
//             <Link href="#" className="group block card p-6 rounded-2xl border border-gray-200 dark:border-gray-800 hover:border-blue-500/50 dark:hover:border-blue-500/50 transition-colors">
//               <div className="flex items-center gap-3 text-sm text-gray-500 mb-4">
//                 <FileText size={16} />
//                 <span>{post.date}</span>
//                 <span>•</span>
//                 <span>{post.readTime}</span>
//               </div>
//               <h3 className="text-xl font-bold group-hover:text-blue-600 transition-colors">{post.title}</h3>
//             </Link>
//           </motion.div>
//         ))}
//       </div>

//       <Link href="#" className="sm:hidden flex items-center justify-center gap-2 mt-8 text-blue-600 font-medium">
//         View all posts <ArrowRight size={16} />
//       </Link>
//     </section>
//   );
// }
