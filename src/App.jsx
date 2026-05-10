import { lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './pages/Hero';
import About from './pages/About';
import Skills from './pages/Skills';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

const Projects = lazy(() => import('./pages/Projects'));

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-indigo-950">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Suspense fallback={<div className="section-wrap text-center">Loading Projects...</div>}>
          <Projects />
        </Suspense>
        <Experience />
        <Contact />
      </main>
    </div>
  );
}
