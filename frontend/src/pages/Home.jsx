import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight, ChevronDown } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Placeholder gradient palettes per artist
const gradients = [
  'from-purple-900 via-black to-gold-600',
  'from-blue-950 via-black to-gold-600',
  'from-red-950 via-black to-gold-600',
  'from-green-950 via-black to-gold-600',
];

export default function Home() {
  const [artists, setArtists] = useState([]);
  const [releases, setReleases] = useState([]);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      axios.get(`${API}/artists?limit=4`),
      axios.get(`${API}/releases?limit=4`),
      axios.get(`${API}/news?limit=3`),
    ])
      .then(([a, r, n]) => {
        setArtists(a.data);
        setReleases(r.data);
        setNews(n.data);
      })
      .catch(() => {
        // Use fallback demo data
        setArtists(demoArtists);
        setReleases(demoReleases);
        setNews(demoNews);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col justify-end pb-24 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-obsidian/70 to-obsidian z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(201,168,76,0.15)_0%,_transparent_60%)]" />
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />

        {/* Big background text */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full flex justify-center opacity-[0.04] select-none pointer-events-none overflow-hidden z-0">
          <span className="font-display text-[28vw] leading-none tracking-tighter whitespace-nowrap">KHUFI</span>
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 w-full">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-12 bg-gold-500" />
              <span className="font-mono text-xs tracking-[0.3em] text-gold-400">EST. 2024 · NAIROBI</span>
            </div>

            <h1 className="font-display text-7xl md:text-[10rem] leading-none tracking-tight mb-6">
              <span className="block text-white">WE ARE</span>
              <span className="block text-gold-gradient">KHUFI</span>
            </h1>

            <p className="font-body text-white/50 text-lg max-w-md mb-10 leading-relaxed">
              East Africa's most dangerous record label. Home to artists who move culture, not just music.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/artists"
                className="flex items-center gap-2 bg-gold-500 text-black font-mono text-sm tracking-widest px-7 py-3 hover:bg-gold-400 transition-colors"
              >
                OUR ROSTER <ArrowRight size={15} />
              </Link>
              <Link
                to="/music"
                className="flex items-center gap-2 border border-white/20 text-white font-mono text-sm tracking-widest px-7 py-3 hover:border-gold-500 hover:text-gold-400 transition-all"
              >
                <Play size={15} /> LATEST DROPS
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-bounce">
          <ChevronDown size={18} className="text-gold-500/60" />
        </div>
      </section>

      {/* ── ARTISTS PREVIEW ── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-gold-400 block mb-3">THE ROSTER</span>
            <h2 className="font-display text-5xl md:text-7xl text-white leading-none">OUR ARTISTS</h2>
          </div>
          <Link
            to="/artists"
            className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest text-white/50 hover:text-gold-400 transition-colors"
          >
            VIEW ALL <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {(artists.length ? artists : demoArtists).map((artist, i) => (
            <Link
              key={artist.id || i}
              to={`/artists/${artist.id || i}`}
              className="group relative aspect-[3/4] overflow-hidden bg-smoke"
            >
              {/* Artist photo or gradient placeholder */}
              {artist.image_url ? (
                <img
                  src={artist.image_url}
                  alt={artist.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
              ) : (
                <div className={`w-full h-full bg-gradient-to-br ${gradients[i % gradients.length]} opacity-80`} />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

              {/* Name */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="font-display text-2xl text-white leading-none group-hover:text-gold-400 transition-colors">
                  {artist.name}
                </h3>
                <p className="font-mono text-xs text-white/40 mt-1 tracking-widest">{artist.genre || 'AFRO / HIP-HOP'}</p>
              </div>

              {/* Gold border reveal on hover */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-500/60 transition-all duration-300" />
            </Link>
          ))}
        </div>
      </section>

      {/* ── LATEST RELEASES ── */}
      <section className="py-24 bg-charcoal">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <span className="font-mono text-xs tracking-[0.3em] text-gold-400 block mb-3">NEW MUSIC</span>
              <h2 className="font-display text-5xl md:text-7xl text-white leading-none">LATEST DROPS</h2>
            </div>
            <Link
              to="/music"
              className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest text-white/50 hover:text-gold-400 transition-colors"
            >
              FULL CATALOG <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/5">
            {(releases.length ? releases : demoReleases).map((rel, i) => (
              <div
                key={rel.id || i}
                className="bg-charcoal p-6 flex gap-5 items-center group hover:bg-smoke transition-colors"
              >
                {/* Cover */}
                <div className="w-16 h-16 flex-shrink-0 bg-smoke border border-white/10 overflow-hidden">
                  {rel.cover_url ? (
                    <img src={rel.cover_url} alt={rel.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${gradients[i % gradients.length]}`} />
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-display text-xl text-white group-hover:text-gold-400 transition-colors truncate">
                    {rel.title}
                  </h4>
                  <p className="font-mono text-xs text-white/40 mt-1 tracking-widest">
                    {rel.artist_name || 'KHUFI ARTIST'} · {rel.type || 'SINGLE'}
                  </p>
                </div>

                <button className="flex-shrink-0 w-10 h-10 border border-white/20 flex items-center justify-center text-white/40 group-hover:border-gold-500 group-hover:text-gold-400 transition-all">
                  <Play size={14} fill="currentColor" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWS STRIP ── */}
      <section className="py-24 max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <span className="font-mono text-xs tracking-[0.3em] text-gold-400 block mb-3">PRESS & UPDATES</span>
            <h2 className="font-display text-5xl md:text-7xl text-white leading-none">NEWS</h2>
          </div>
          <Link
            to="/news"
            className="hidden md:flex items-center gap-2 font-mono text-xs tracking-widest text-white/50 hover:text-gold-400 transition-colors"
          >
            ALL NEWS <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {(news.length ? news : demoNews).map((item, i) => (
            <Link
              key={item.id || i}
              to={`/news/${item.id || i}`}
              className="group border border-white/10 p-6 hover:border-gold-500/40 transition-all"
            >
              <span className="font-mono text-xs text-gold-500 tracking-widest">
                {item.category || 'LABEL NEWS'}
              </span>
              <h3 className="font-display text-2xl text-white mt-3 mb-4 leading-tight group-hover:text-gold-400 transition-colors">
                {item.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed line-clamp-3">{item.excerpt}</p>
              <div className="flex items-center gap-2 mt-6 font-mono text-xs text-white/30">
                <span>{item.published_at ? new Date(item.published_at).toLocaleDateString() : 'JUN 2024'}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── SUBMISSION CTA ── */}
      <section className="py-24 bg-gradient-to-r from-gold-600/10 via-gold-500/5 to-gold-600/10 border-y border-gold-500/20">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="font-mono text-xs tracking-[0.3em] text-gold-400 block mb-4">GOT TALENT?</span>
          <h2 className="font-display text-6xl md:text-8xl text-white leading-none mb-6">
            JOIN THE MOVEMENT
          </h2>
          <p className="text-white/40 mb-10 text-lg">
            We're always looking for the next voice that changes everything.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-gold-500 text-black font-mono text-sm tracking-widest px-10 py-4 hover:bg-gold-400 transition-colors"
          >
            SUBMIT YOUR DEMO <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

// ─── DEMO DATA (used when API is offline) ───────────────────────────────────

const demoArtists = [
  { id: 1, name: 'MWAS K', genre: 'AFRO / TRAP' },
  { id: 2, name: 'SELI', genre: 'R&B / SOUL' },
  { id: 3, name: 'DJUKA', genre: 'HIP-HOP / DRILL' },
  { id: 4, name: 'XYLA', genre: 'AFROPOP / ALT' },
];

const demoReleases = [
  { id: 1, title: 'MIDNIGHT RUN', artist_name: 'MWAS K', type: 'SINGLE' },
  { id: 2, title: 'NAIROBI NIGHTS', artist_name: 'SELI', type: 'EP' },
  { id: 3, title: 'STREETS OF EASTLANDS', artist_name: 'DJUKA', type: 'ALBUM' },
  { id: 4, title: 'FREQUENCIES', artist_name: 'XYLA', type: 'SINGLE' },
];

const demoNews = [
  {
    id: 1,
    title: 'KHUFI RECORDS SIGNS THREE NEW ARTISTS FOR 2024',
    excerpt: 'The label continues its expansion with three groundbreaking signings from Nairobi and Mombasa, representing the full spectrum of East African sound.',
    category: 'LABEL NEWS',
  },
  {
    id: 2,
    title: 'MWAS K DROPS SURPRISE COLLAB WITH GENGETONE LEGEND',
    excerpt: 'The debut single landed at number one across all major Kenyan streaming platforms within 48 hours of release — a historic moment for the label.',
    category: 'ARTIST NEWS',
  },
  {
    id: 3,
    title: "KHUFI ANNOUNCES EAST AFRICA'S FIRST ALL-LABEL TOUR",
    excerpt: '12 cities. 6 countries. One movement. KHUFI Records is taking the whole roster on the road starting August 2024.',
    category: 'EVENTS',
  },
];
