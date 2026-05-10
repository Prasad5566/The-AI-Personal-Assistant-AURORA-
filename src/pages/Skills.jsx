import SectionTitle from '../components/SectionTitle';
import { motion } from 'framer-motion';

const categories = {
  Frontend: ['React', 'Tailwind CSS', 'JavaScript', 'HTML/CSS'],
  Backend: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'MySQL'],
  'AI/ML': ['LLMs', 'RAG', 'NLP', 'Generative AI', 'Agentic AI'],
  Cloud: ['AWS', 'Docker', 'CI/CD', 'Cloud Security'],
};

export default function Skills() {
  return (
    <section id="skills" className="section-wrap">
      <SectionTitle title="Skills" subtitle="Core Technical Capabilities" />
      <div className="grid md:grid-cols-2 gap-6">
        {Object.entries(categories).map(([cat, items], i) => (
          <motion.div key={cat} className="glass rounded-2xl p-6" initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <h3 className="font-bold mb-4">{cat}</h3>
            <div className="space-y-3">
              {items.map((item) => <div key={item} className="bg-white/5 rounded-lg px-3 py-2 border border-white/10">{item}</div>)}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
