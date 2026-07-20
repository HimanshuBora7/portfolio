// "use client";
// import { motion } from "framer-motion";
// import { GitPullRequest, Star, GitCommit } from "lucide-react";

// export default function GithubOpenSource() {
//   return (
//     <section>
//       <h2 className="text-3xl font-bold mb-10 flex items-center gap-4">
//         GitHub Activity
//         <div className="h-[1px] flex-1 bg-gray-200 dark:bg-gray-800"></div>
//       </h2>

//       <div className="grid md:grid-cols-2 gap-6">
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="card p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex flex-col items-center justify-center min-h-[200px]"
//         >
//           <div className="text-gray-400 mb-4 flex gap-2">
//             {[...Array(7)].map((_, week) => (
//               <div key={week} className="flex flex-col gap-2">
//                 {[...Array(5)].map((_, day) => (
//                   <div
//                     key={day}
//                     className={`w-4 h-4 rounded-sm ${Math.random() > 0.7 ? 'bg-blue-500' : Math.random() > 0.4 ? 'bg-blue-300 dark:bg-blue-900' : 'bg-gray-100 dark:bg-gray-800'}`}
//                   ></div>
//                 ))}
//               </div>
//             ))}
//           </div>
//           <p className="text-sm font-medium text-gray-500">Contribution Graph Simulation</p>
//         </motion.div>

//         <div className="grid grid-cols-2 gap-4">
//           {[
//             { label: "Repositories", value: "34", icon: <GitPullRequest className="text-purple-500" /> },
//             { label: "Total Stars", value: "128", icon: <Star className="text-yellow-500" /> },
//             { label: "Total Commits", value: "1,204", icon: <GitCommit className="text-blue-500" /> },
//             { label: "Current Streak", value: "14 Days", icon: <div className="text-xl">🔥</div> }
//           ].map((stat, idx) => (
//              <motion.div
//                key={idx}
//                initial={{ opacity: 0, y: 20 }}
//                whileInView={{ opacity: 1, y: 0 }}
//                viewport={{ once: true }}
//                transition={{ delay: idx * 0.1 }}
//                className="card p-6 rounded-2xl border border-gray-200 dark:border-gray-800 flex flex-col justify-center items-center text-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
//              >
//                {stat.icon}
//                <div className="text-2xl font-bold">{stat.value}</div>
//                <div className="text-sm text-gray-500 font-medium">{stat.label}</div>
//              </motion.div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
