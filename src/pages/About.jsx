import SectionTitle from '../components/SectionTitle';

const skills = ['ReactJS', 'Spring Boot', 'FastAPI', 'AWS', 'Docker', 'RAG', 'LLMs', 'MySQL'];

export default function About() {
  return (
    <section id="about" className="section-wrap">
      <SectionTitle title="About Me" subtitle="Professional Snapshot" />
      <div className="glass rounded-2xl p-8">
        <p className="text-slate-300 leading-relaxed">Software Engineer with hands-on experience in full-stack development, AI/ML systems, and cloud deployment. Currently a Software Engineer Trainee at Cisco Systems, focused on enterprise-grade scalable and secure architectures.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          {skills.map((skill) => <span key={skill} className="px-3 py-1 rounded-full bg-white/10 border border-white/15">{skill}</span>)}
        </div>
      </div>
    </section>
  );
}
