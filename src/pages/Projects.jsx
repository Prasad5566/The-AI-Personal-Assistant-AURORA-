import { motion } from 'framer-motion';
import SectionTitle from '../components/SectionTitle';

const projects = [
  { title: 'Aurora AI Assistant', desc: 'Context-aware assistant built with OpenAI GPT and RAG architecture.', stack: 'Python, React, AWS, MySQL, RAG' },
  { title: 'AI SaaS Data Protection', desc: 'RAG + CASB based security system for AI SaaS governance and data leak prevention.', stack: 'Python, FastAPI, Vector DB, CASB' },
  { title: 'Autonomous AI Agent', desc: 'Agentic workflow system for tool-use automation and multi-step reasoning tasks.', stack: 'Python, MCP, LLMs, Docker' },
];

export default function Projects() {
  return (
    <section id="projects" className="section-wrap">
      <SectionTitle title="Projects" subtitle="Selected Work" />
      <div className="grid md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <motion.article key={project.title} whileHover={{ rotateX: 4, rotateY: -4, y: -8 }} className="glass rounded-2xl overflow-hidden">
            <div className="h-40 bg-gradient-to-br from-blue-500/40 to-purple-500/40" />
            <div className="p-5">
              <h3 className="font-semibold text-lg">{project.title}</h3>
              <p className="text-sm text-slate-300 mt-2">{project.desc}</p>
              <p className="text-xs text-brand-400 mt-3">{project.stack}</p>
              <div className="flex gap-3 mt-4">
                <button className="px-3 py-2 text-sm rounded-lg bg-white/10">GitHub</button>
                <button className="px-3 py-2 text-sm rounded-lg bg-gradient-to-r from-blue-500 to-purple-500">Live Demo</button>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
