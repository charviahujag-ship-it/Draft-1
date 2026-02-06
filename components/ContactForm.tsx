import React, { useState } from 'react';

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    setStatus('submitting');

    try {
      const response = await fetch("https://formspree.io/f/xkobjwea", {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        setFormData({ name: '', email: '', message: '' });
        // Reset to idle after 5 seconds to allow new messages
        setTimeout(() => setStatus('idle'), 5000);
      } else {
        setStatus('error');
        setTimeout(() => setStatus('idle'), 3000);
      }
    } catch (error) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
    }
  };

  if (status === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="w-24 h-24 rounded-full bg-accent flex items-center justify-center mb-8">
          <span className="text-4xl">✓</span>
        </div>
        <h3 className="text-4xl font-sans font-extrabold tracking-tighter uppercase mb-4">Transmission Complete</h3>
        <p className="text-[10px] font-black tracking-[0.4em] uppercase opacity-40">System Synchronized. I will be in touch soon.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="relative flex flex-col gap-16">
      <div className="flex items-center gap-6 mb-8">
        <span className="text-[12px] font-black tracking-[0.6em] uppercase text-primary">
          {status === 'error' ? 'Transmission_Failed' : 'Secure_Channel'}
        </span>
        <div className={`flex-1 h-[2px] transition-colors duration-500 ${status === 'error' ? 'bg-red-500' : 'bg-primary/20'}`}></div>
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        <div className="group relative">
          <label className="text-[9px] font-black tracking-widest uppercase opacity-30 mb-2 block group-focus-within:opacity-100 group-focus-within:text-primary transition-all">Identity_01</label>
          <input
            required
            name="name"
            type="text"
            className="w-full bg-transparent border-b-2 border-ink/20 dark:border-paper/20 py-4 outline-none focus:border-primary transition-all duration-500 font-sans font-bold text-3xl tracking-tighter hover-trigger placeholder:opacity-10"
            placeholder="Your Name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>

        <div className="group relative">
          <label className="text-[9px] font-black tracking-widest uppercase opacity-30 mb-2 block group-focus-within:opacity-100 group-focus-within:text-primary transition-all">Channel_02</label>
          <input
            required
            name="email"
            type="email"
            className="w-full bg-transparent border-b-2 border-ink/20 dark:border-paper/20 py-4 outline-none focus:border-primary transition-all duration-500 font-sans font-bold text-3xl tracking-tighter hover-trigger placeholder:opacity-10"
            placeholder="Your Email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          />
        </div>
      </div>

      <div className="group relative mt-8">
        <label className="text-[9px] font-black tracking-widest uppercase opacity-30 mb-2 block group-focus-within:opacity-100 group-focus-within:text-primary transition-all">Intent_03</label>
        <textarea
          required
          name="message"
          rows={1}
          className="w-full bg-transparent border-b-2 border-ink/20 dark:border-paper/20 py-4 outline-none focus:border-primary transition-all duration-500 font-sans font-bold text-3xl tracking-tighter resize-none hover-trigger placeholder:opacity-10"
          placeholder="Message Brief"
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
        />
      </div>

      <div className="mt-16 flex items-center justify-between group">
        <div className="flex flex-col gap-1">
           <span className="text-[10px] font-black tracking-widest uppercase opacity-40 group-hover:opacity-100 transition-opacity">
            {status === 'submitting' ? 'Transmitting...' : status === 'error' ? 'Retry Sequence' : 'Confirm Transmission'}
           </span>
           <span className="text-[8px] font-mono opacity-20">
            {status === 'submitting' ? 'UPLOADING_PACKETS' : 'SYSTEM_SYNC_READY'}
           </span>
        </div>
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`hover-trigger relative h-24 w-24 rounded-full border-2 border-primary text-paper font-black text-xl flex items-center justify-center transition-all duration-700 hover:scale-110 disabled:opacity-50 disabled:cursor-wait ${status === 'error' ? 'bg-red-500 border-red-500' : 'bg-primary hover:bg-accent hover:border-accent hover:text-ink'}`}
        >
          <span className={`relative z-10 transition-transform duration-500 ${status === 'submitting' ? 'animate-bounce' : ''}`}>
            {status === 'submitting' ? '...' : '↑'}
          </span>
        </button>
      </div>
    </form>
  );
};

export default ContactForm;