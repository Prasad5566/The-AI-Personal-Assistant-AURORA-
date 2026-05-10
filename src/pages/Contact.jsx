import { useState } from 'react';
import SectionTitle from '../components/SectionTitle';

export default function Contact() {
  const [status, setStatus] = useState('');
  const submit = (e) => {
    e.preventDefault();
    setStatus('Message sent successfully (mock API).');
    e.target.reset();
  };

  return (
    <section id="contact" className="section-wrap pb-24">
      <SectionTitle title="Contact" subtitle="Let’s build something impactful" />
      <form onSubmit={submit} className="glass rounded-2xl p-8 max-w-2xl mx-auto space-y-4">
        <input required placeholder="Name" className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3" />
        <input required type="email" placeholder="Email" className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3" />
        <textarea required rows="5" placeholder="Message" className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3" />
        <button className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-purple-500 font-semibold">Send Message</button>
        {status && <p className="text-green-400 text-sm">{status}</p>}
      </form>
    </section>
  );
}
