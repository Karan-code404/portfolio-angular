import React from 'react';
import { Code2, Cpu, Database } from 'lucide-react';

export default function Skills() {
  const skillGroups = [
    {
      title: 'MERN & Full-Stack Web',
      icon: Code2,
      accent: 'cyan',
      skills: [
        'MongoDB',
        'Express.js',
        'React',
        'Node.js',
        'Angular',
        'NestJS',
        'TypeScript',
        'JavaScript (ES6+)',
        'REST APIs',
        'HTML5',
        'Modular CSS'
      ]
    },
    {
      title: 'AI Agents & Generative AI',
      icon: Cpu,
      accent: 'blue',
      skills: [
        'Autonomous AI Agents',
        'LangGraph',
        'LangChain',
        'RAG (Retrieval-Augmented Generation)',
        'FastAPI',
        'Python',
        'Prompt Engineering',
        'Groq',
        'ChromaDB',
        'Sentence Transformers',
        'Google GenAI SDK'
      ]
    },
    {
      title: 'Databases, Cloud & DevOps',
      icon: Database,
      accent: 'teal',
      skills: [
        'PostgreSQL',
        'MySQL',
        'Firebase',
        'Supabase',
        'Docker',
        'AWS',
        'Oracle Cloud (OCI)',
        'Git',
        'GitHub',
        'Render',
        'Netlify'
      ]
    }
  ];

  const accentStyles = {
    cyan: {
      cardHover: 'hover:border-cyan-500/30',
      iconWrap: 'bg-cyan-500/10 text-cyan-400',
      pillHover: 'hover:border-cyan-400/50 hover:text-cyan-300'
    },
    blue: {
      cardHover: 'hover:border-blue-500/30',
      iconWrap: 'bg-blue-500/10 text-blue-400',
      pillHover: 'hover:border-blue-400/50 hover:text-blue-300'
    },
    teal: {
      cardHover: 'hover:border-teal-500/30',
      iconWrap: 'bg-teal-500/10 text-teal-400',
      pillHover: 'hover:border-teal-400/50 hover:text-teal-300'
    }
  };

  return (
    <section id="skills" className="py-20 px-6 md:px-12 max-w-7xl mx-auto scroll-mt-20">
      <div className="mb-12">
        <h2 className="text-sm font-extrabold uppercase tracking-widest text-cyan-400 mb-3">
          02. Expertise
        </h2>
        <h3 className="text-4xl font-extrabold text-white tracking-tight">
          My Skills
        </h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {skillGroups.map((group) => {
          const IconComponent = group.icon;
          const styles = accentStyles[group.accent];

          return (
            <div
              key={group.title}
              className={`relative group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-3xl p-8 ${styles.cardHover} transition-all duration-300`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className={`p-3 ${styles.iconWrap} rounded-2xl group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent size={28} />
                </div>
                <h4 className="text-xl font-bold text-white leading-snug">{group.title}</h4>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className={`px-3 py-1.5 rounded-xl text-sm font-medium bg-slate-800/70 text-slate-200 border border-slate-700/80 ${styles.pillHover} transition-colors duration-200`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
