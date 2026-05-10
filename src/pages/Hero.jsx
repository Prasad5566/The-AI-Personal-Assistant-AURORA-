import { motion } from 'framer-motion';
import { useTypingEffect } from '../hooks/useTypingEffect';

const roles = ['Software Engineer', 'AI Engineer', 'Cloud Enthusiast'];

export default function Hero() {
  const typed = useTypingEffect(roles);

  return (
    <section id="home" className="section-wrap min-h-[88vh] grid md:grid-cols-2 items-center gap-10">
      <div>
        <p className="text-brand-400 mb-2">Hello, I&apos;m</p>
        <h1 className="text-5xl md:text-6xl font-black">Prasad Maddikar</h1>
        <h2 className="text-2xl mt-4 text-slate-300 h-8">{typed}<span className="animate-pulse">|</span></h2>
        <p className="mt-6 text-slate-300 max-w-xl">Building intelligent systems with AI, scalable backend architectures, and modern web experiences.</p>
        <div className="mt-8 flex gap-4">
          <a href="#projects" className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 font-semibold">Projects</a>
          <a href="#" className="px-6 py-3 rounded-xl border border-white/20 glass">Resume</a>
        </div>
      </div>
      <motion.img
        src="/Prasad.png"
        alt="Prasad Maddikar"
        className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-3xl mx-auto glass animate-float"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      />
    </section>
  );
}
