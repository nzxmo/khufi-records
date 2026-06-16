import { useState } from 'react';
import { Send, MapPin, Mail, Phone } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '', type: 'DEMO' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post(`${API}/contact`, form);
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '', type: 'DEMO' });
    } catch {
      setStatus('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24">
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-gold-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-gold-400">GET IN TOUCH</span>
        </div>
        <h1 className="font-display text-7xl md:text-[9rem] leading-none text-white mb-16">CONTACT</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Info */}
          <div className="space-y-10">
            <div>
              <h3 className="font-display text-2xl text-white mb-6">REACH US</h3>
              <div className="space-y-4">
                {[
                  { Icon: MapPin, label: 'ADDRESS', value: 'Westlands, Nairobi, Kenya' },
                  { Icon: Mail, label: 'EMAIL', value: 'info@khufirecords.com' },
                  { Icon: Phone, label: 'PHONE', value: '+254 700 000 000' },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-3 items-start">
                    <Icon size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="font-mono text-[10px] text-white/30 tracking-widest">{label}</p>
                      <p className="text-white/70 text-sm mt-0.5">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border border-gold-500/20 p-5">
              <h4 className="font-mono text-xs text-gold-400 tracking-widest mb-3">DEMO SUBMISSIONS</h4>
              <p className="text-white/50 text-sm leading-relaxed">
                We listen to every demo. Send us your best work — SoundCloud links, YouTube, or direct file uploads via the form.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-2 space-y-4">
            {/* Type selector */}
            <div className="flex gap-2">
              {['DEMO', 'BOOKING', 'PRESS', 'GENERAL'].map(t => (
                <button
                  key={t}
                  onClick={() => setForm(f => ({ ...f, type: t }))}
                  className={`font-mono text-xs tracking-widest px-4 py-2 transition-all ${
                    form.type === t ? 'bg-gold-500 text-black' : 'border border-white/10 text-white/40 hover:text-white'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="font-mono text-[10px] text-white/30 tracking-widest block mb-2">NAME</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                  className="w-full bg-smoke border border-white/10 text-white px-4 py-3 text-sm focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] text-white/30 tracking-widest block mb-2">EMAIL</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                  className="w-full bg-smoke border border-white/10 text-white px-4 py-3 text-sm focus:border-gold-500 focus:outline-none transition-colors"
                  placeholder="your@email.com"
                />
              </div>
            </div>

            <div>
              <label className="font-mono text-[10px] text-white/30 tracking-widest block mb-2">SUBJECT</label>
              <input
                type="text"
                value={form.subject}
                onChange={e => setForm(f => ({ ...f, subject: e.target.value }))}
                className="w-full bg-smoke border border-white/10 text-white px-4 py-3 text-sm focus:border-gold-500 focus:outline-none transition-colors"
                placeholder="What's this about?"
              />
            </div>

            <div>
              <label className="font-mono text-[10px] text-white/30 tracking-widest block mb-2">MESSAGE</label>
              <textarea
                rows={6}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                className="w-full bg-smoke border border-white/10 text-white px-4 py-3 text-sm focus:border-gold-500 focus:outline-none transition-colors resize-none"
                placeholder="Tell us what you need..."
              />
            </div>

            {status === 'success' && (
              <div className="border border-gold-500/40 bg-gold-500/5 p-4">
                <p className="font-mono text-xs text-gold-400 tracking-widest">MESSAGE SENT. WE'LL BE IN TOUCH.</p>
              </div>
            )}
            {status === 'error' && (
              <div className="border border-red-500/40 bg-red-500/5 p-4">
                <p className="font-mono text-xs text-red-400 tracking-widest">FAILED TO SEND. TRY AGAIN.</p>
              </div>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || !form.name || !form.email || !form.message}
              className="flex items-center gap-3 bg-gold-500 text-black font-mono text-sm tracking-widest px-8 py-3 hover:bg-gold-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {loading ? 'SENDING...' : 'SEND MESSAGE'} <Send size={14} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
