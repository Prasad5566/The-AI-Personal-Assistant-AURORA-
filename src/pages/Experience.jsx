import SectionTitle from '../components/SectionTitle';

const exp = [
  { role: 'Software Engineer Trainee', org: 'Cisco Systems Pvt. Ltd.', date: 'Apr 2026 - Present', text: 'Enterprise-level training in cloud architecture, security protocols, and scalable system design. Working with Agile/Scrum and CI/CD practices.' },
  { role: 'Full Stack Development Intern', org: 'KodNest Technologies', date: 'Jan 2025 - Jul 2025', text: 'Built full-stack apps with Java, Spring Boot, ReactJS, and MySQL. Delivered authentication, CRUD modules, and optimized SQL queries.' },
];

export default function Experience() {
  return (
    <section id="experience" className="section-wrap">
      <SectionTitle title="Experience" subtitle="Professional Journey" />
      <div className="relative border-l border-white/20 ml-3 space-y-8">
        {exp.map((item) => (
          <div key={item.role} className="ml-6 glass rounded-2xl p-5 relative">
            <span className="absolute -left-[35px] top-6 w-3 h-3 rounded-full bg-brand-400" />
            <p className="text-sm text-brand-300">{item.date}</p>
            <h3 className="font-semibold text-lg">{item.role}</h3>
            <p className="text-slate-300 text-sm">{item.org}</p>
            <p className="text-slate-300 mt-2">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
