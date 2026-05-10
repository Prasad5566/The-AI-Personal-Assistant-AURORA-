const links = ['about', 'skills', 'projects', 'experience', 'contact'];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 backdrop-blur-xl bg-slate-950/70">
      <nav className="section-wrap py-4 flex items-center justify-between">
        <a href="#home" className="font-bold tracking-wide text-lg">Prasad<span className="text-brand-400">.dev</span></a>
        <ul className="hidden md:flex gap-6 text-sm capitalize">
          {links.map((link) => (
            <li key={link}><a href={`#${link}`} className="hover:text-brand-400 transition-colors">{link}</a></li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
