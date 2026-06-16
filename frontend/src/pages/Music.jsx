import { useState, useEffect } from 'react';
import { Play, Pause, Music as MusicIcon, ExternalLink } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const gradients = [
  'from-purple-800 to-indigo-900',
  'from-rose-800 to-orange-900',
  'from-emerald-800 to-teal-900',
  'from-amber-700 to-yellow-900',
  'from-blue-800 to-sky-900',
  'from-fuchsia-800 to-pink-900',
];

const demoReleases = [
  { id: 1, title: 'MIDNIGHT RUN', artist_name: 'MWAS K', type: 'SINGLE', year: 2024, plays: '1.2M' },
  { id: 2, title: 'NAIROBI NIGHTS', artist_name: 'SELI', type: 'EP', year: 2024, plays: '800K', tracks: 6 },
  { id: 3, title: 'STREETS OF EASTLANDS', artist_name: 'DJUKA', type: 'ALBUM', year: 2024, plays: '3.4M', tracks: 14 },
  { id: 4, title: 'FREQUENCIES', artist_name: 'XYLA', type: 'SINGLE', year: 2024, plays: '650K' },
  { id: 5, title: 'FIRE IN THE COAST', artist_name: 'BARON', type: 'SINGLE', year: 2024, plays: '900K' },
  { id: 6, title: 'GOLDEN ERA', artist_name: 'NOVA T', type: 'EP', year: 2024, plays: '450K', tracks: 5 },
  { id: 7, title: 'HUSTLE ANTHEM', artist_name: 'MWAS K', type: 'SINGLE', year: 2023, plays: '2.1M' },
  { id: 8, title: 'NEON CITY', artist_name: 'SELI', type: 'SINGLE', year: 2023, plays: '1.8M' },
];

const TYPES = ['ALL', 'SINGLE', 'EP', 'ALBUM'];

export default function Music() {
  const [releases, setReleases] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [playing, setPlaying] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/releases`)
      .then(r => setReleases(r.data))
      .catch(() => setReleases(demoReleases))
      .finally(() => setLoading(false));
  }, []);

  const filtered = releases.filter(r =>
    filter === 'ALL' ? true : r.type === filter
  );

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-gold-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-gold-400">CATALOG</span>
        </div>
        <h1 className="font-display text-7xl md:text-[9rem] leading-none text-white mb-10">MUSIC</h1>

        {/* Filter tabs */}
        <div className="flex gap-1">
          {TYPES.map(type => (
            <button
              key={type}
              onClick={() => setFilter(type)}
              className={`font-mono text-xs tracking-widest px-5 py-2 transition-all ${
                filter === type
                  ? 'bg-gold-500 text-black'
                  : 'border border-white/10 text-white/40 hover:text-white hover:border-white/30'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </section>

      {/* Releases grid */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {filtered.map((rel, i) => (
            <div key={rel.id} className="group">
              {/* Cover */}
              <div className="relative aspect-square overflow-hidden mb-4">
                {rel.cover_url ? (
                  <img src={rel.cover_url} alt={rel.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center`}>
                    <MusicIcon size={32} className="text-white/20" />
                  </div>
                )}

                {/* Play overlay */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => setPlaying(playing === rel.id ? null : rel.id)}
                    className="w-14 h-14 bg-gold-500 flex items-center justify-center hover:bg-gold-400 transition-colors"
                  >
                    {playing === rel.id
                      ? <Pause size={20} className="text-black" fill="black" />
                      : <Play size={20} className="text-black" fill="black" />
                    }
                  </button>
                </div>

                {/* Type badge */}
                <div className="absolute top-2 left-2 bg-black/80 border border-gold-500/40 px-2 py-0.5">
                  <span className="font-mono text-[10px] text-gold-400 tracking-widest">{rel.type}</span>
                </div>

                {/* Playing indicator */}
                {playing === rel.id && (
                  <div className="absolute bottom-2 right-2 flex gap-0.5 items-end h-4">
                    {[3, 5, 4, 6, 3].map((h, k) => (
                      <div
                        key={k}
                        className="w-0.5 bg-gold-400 animate-pulse"
                        style={{ height: `${h * 2}px`, animationDelay: `${k * 0.1}s` }}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Info */}
              <h3 className="font-display text-xl text-white group-hover:text-gold-400 transition-colors leading-none truncate">
                {rel.title}
              </h3>
              <p className="font-mono text-xs text-white/40 mt-1 tracking-widest">{rel.artist_name}</p>

              <div className="flex items-center justify-between mt-2">
                <span className="font-mono text-[10px] text-white/20">{rel.year} {rel.tracks ? `· ${rel.tracks} TRACKS` : ''}</span>
                {rel.plays && (
                  <span className="font-mono text-[10px] text-gold-500/60">{rel.plays} PLAYS</span>
                )}
              </div>

              {/* Streaming links */}
              <div className="flex gap-2 mt-3">
                {['Spotify', 'Apple', 'Boomplay'].map(platform => (
                  <a
                    key={platform}
                    href="#"
                    className="font-mono text-[9px] text-white/20 hover:text-gold-400 transition-colors tracking-wider flex items-center gap-1"
                  >
                    {platform} <ExternalLink size={8} />
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && !loading && (
          <div className="text-center py-24">
            <p className="font-mono text-white/30 text-sm tracking-widest">NO RELEASES FOUND</p>
          </div>
        )}
      </section>
    </div>
  );
}
