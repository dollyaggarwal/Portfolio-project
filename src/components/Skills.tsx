import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { skills } from '../data/portfolio';

const categoryIcons: Record<string, string> = {
  "Frontend": "🎨",
  "Backend": "⚙️",
  "Languages": "🔤",
  "AI Concepts": "🤖",
  "Developer Tools": "🛠️",
};

const categoryColors: Record<string, { bg: string; border: string; text: string }> = {
  "Frontend": { bg: "bg-blue-50", border: "border-blue-200", text: "text-blue-700" },
  "Backend": { bg: "bg-green-50", border: "border-green-200", text: "text-green-700" },
  "Languages": { bg: "bg-orange-50", border: "border-orange-200", text: "text-orange-700" },
  "AI Concepts": { bg: "bg-purple-50", border: "border-purple-200", text: "text-purple-700" },
  "Developer Tools": { bg: "bg-slate-50", border: "border-slate-200", text: "text-slate-700" },
};

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-slate-50 to-white" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-primary-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit spanning frontend frameworks, backend technologies, and modern development practices to build scalable web applications.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(skills).map(([category, skillList], categoryIndex) => {
            const colors = categoryColors[category] || categoryColors["Developer Tools"];
            return (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.1 + categoryIndex * 0.1 }}
                className={`p-6 rounded-2xl border ${colors.border} ${colors.bg} hover:shadow-lg transition-all`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-2xl">{categoryIcons[category]}</span>
                  <h3 className={`font-semibold text-lg ${colors.text}`}>{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, index) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: 0.2 + categoryIndex * 0.1 + index * 0.05 }}
                      className="px-3 py-1.5 bg-white rounded-lg text-sm font-medium text-slate-700 border border-slate-200 hover:border-primary-300 hover:text-primary-600 transition-colors cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
