import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const demoNews = [
  {
    id: 1,
    title: 'KHUFI RECORDS SIGNS THREE NEW ARTISTS FOR 2024',
    excerpt: 'The label continues its expansion with three groundbreaking signings from Nairobi and Mombasa, representing the full spectrum of East African sound. Each artist brings a unique voice that adds to the KHUFI legacy.',
    category: 'LABEL NEWS',
    published_at: '2024-06-01',
    featured: true,
  },
  {
    id: 2,
    title: 'DJUKA BREAKS STREAMING RECORD ON BOOMPLAY',
    excerpt: 'The Eastlands rapper\'s debut album surpassed 1 million streams in just 72 hours — the fastest any Kenyan artist has achieved that milestone on the platform.',
    category: 'MILESTONE',
    published_at: '2024-05-20',
  },
  {
    id: 3,
    title: "KHUFI ANNOUNCES EAST AFRICA'S FIRST ALL-LABEL TOUR",
    excerpt: '12 cities. 6 countries. One movement. KHUFI Records is taking the whole roster on the road starting August 2024. Tickets on sale July 1st.',
    category: 'EVENTS',
    published_at: '2024-05-10',
  },
  {
    id: 4,
    title: 'SELI NAMED IN TOP 10 R&B ARTISTS TO WATCH — BILLBOARD AFRICA',
    excerpt: 'The Mombasa-born vocalist earned a coveted spot on Billboard Africa\'s annual list, cementing her rise as one of the continent\'s most exciting voices in soul and R&B.',
    category: 'PRESS',
    published_at: '2024-04-28',
  },
  {
    id: 5,
    title: 'KHUFI PUBLISHING DIVISION LAUNCHES, PROTECTING ARTIST IP',
    excerpt: 'In a major move for East African artists\' rights, KHUFI\'s new publishing arm will handle royalty collection, sync licensing, and full copyright management for all label artists.',
    category: 'BUSINESS',
    published_at: '2024-04-15',
  },
  {
    id: 6,
    title: 'MWAS K DROPS SURPRISE COLLAB WITH GENGETONE LEGEND',
    excerpt: 'Nobody saw this coming. The collaboration between two generations of Kenyan street music landed at number one across all major streaming platforms within 48 hours.',
    category: 'ARTIST NEWS',
    published_at: '2024-04-02',
  },
];

const CATS = ['ALL', 'LABEL NEWS', 'ARTIST NEWS', 'EVENTS', 'PRESS', 'MILESTONE', 'BUSINESS'];

export default function News() {
  const [news, setNews] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/news`)
      .then(r => setNews(r.data))
      .catch(() => setNews(demoNews))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === 'ALL' ? news : news.filter(n => n.category === filter);
  const featured = filtered.find(n => n.featured);
  const rest = filtered.filter(n => !n.featured);

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-gold-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-gold-400">PRESS & UPDATES</span>
        </div>
        <h1 className="font-display text-7xl md:text-[9rem] leading-none text-white mb-10">NEWS</h1>

        {/* Category filters */}
        <div className="flex flex-wrap gap-1">
          {CATS.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`font-mono text-xs tracking-widest px-4 py-1.5 transition-all ${
                filter === cat
                  ? 'bg-gold-500 text-black'
                  : 'border border-white/10 text-white/40 hover:text-white hover:border-white/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="px-6 max-w-7xl mx-auto pb-24">
        {/* Featured */}
        {featured && (
          <Link
            to={`/news/${featured.id}`}
            className="group block border border-gold-500/20 p-8 md:p-12 mb-6 hover:border-gold-500/60 transition-all bg-smoke relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold-500/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            <span className="font-mono text-xs text-gold-400 tracking-widest">{featured.category} · FEATURED</span>
            <h2 className="font-display text-4xl md:text-6xl text-white mt-4 mb-6 max-w-3xl leading-tight group-hover:text-gold-400 transition-colors">
              {featured.title}
            </h2>
            <p className="text-white/50 text-base leading-relaxed max-w-2xl mb-6">{featured.excerpt}</p>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 font-mono text-xs text-white/30">
                <Calendar size={12} />
                {new Date(featured.published_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
              <div className="flex items-center gap-2 font-mono text-xs text-gold-400">
                READ MORE <ArrowRight size={12} />
              </div>
            </div>
          </Link>
        )}

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {rest.map(item => (
            <Link
              key={item.id}
              to={`/news/${item.id}`}
              className="group border border-white/10 p-6 hover:border-gold-500/40 transition-all"
            >
              <span className="font-mono text-xs text-gold-500 tracking-widest">{item.category}</span>
              <h3 className="font-display text-2xl text-white mt-3 mb-4 leading-tight group-hover:text-gold-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed line-clamp-3 mb-6">{item.excerpt}</p>
              <div className="flex items-center gap-2 font-mono text-xs text-white/25">
                <Calendar size={11} />
                {new Date(item.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
