import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const gradients = [
  'from-purple-900 to-indigo-950',
  'from-rose-900 to-orange-950',
  'from-emerald-900 to-teal-950',
  'from-amber-800 to-yellow-950',
  'from-blue-900 to-sky-950',
  'from-fuchsia-900 to-pink-950',
];

const demoArtists = [
  { id: 1, name: 'MWAS K', genre: 'AFRO / TRAP', bio: 'From Eastlands to everywhere. Mwas K is redefining what Kenyan trap sounds like.', streams: '4.2M' },
  { id: 2, name: 'SELI', genre: 'R&B / SOUL', bio: 'Mombasa-born soul singer whose voice cuts through everything around it.', streams: '2.8M' },
  { id: 3, name: 'DJUKA', genre: 'HIP-HOP / DRILL', bio: 'Lyricism meets street energy. DJUKA is what happens when talent has no ceiling.', streams: '6.1M' },
  { id: 4, name: 'XYLA', genre: 'AFROPOP / ALT', bio: 'Alternative Afropop pioneer blending Kikuyu folk with modern production.', streams: '1.9M' },
  { id: 5, name: 'BARON', genre: 'AFROBEATS', bio: 'Lagos-trained, Nairobi-based. BARON brings pan-African fire to every track.', streams: '3.5M' },
  { id: 6, name: 'NOVA T', genre: 'POP / R&B', bio: 'NOVA T is the future of East African pop. Period.', streams: '2.1M' },
];

export default function Artists() {
  const [artists, setArtists] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API}/artists`)
      .then(r => setArtists(r.data))
      .catch(() => setArtists(demoArtists))
      .finally(() => setLoading(false));
  }, []);

  const filtered = artists.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    (a.genre || '').toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-24">
      {/* Header */}
      <section className="py-16 px-6 max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-px w-12 bg-gold-500" />
          <span className="font-mono text-xs tracking-[0.3em] text-gold-400">THE ROSTER</span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h1 className="font-display text-7xl md:text-[9rem] leading-none text-white">ARTISTS</h1>
          <div className="relative md:mb-4">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              type="text"
              placeholder="Search roster..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-smoke border border-white/10 text-white placeholder-white/30 font-mono text-xs tracking-widest pl-9 pr-4 py-3 focus:border-gold-500 focus:outline-none w-64"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 max-w-7xl mx-auto pb-24">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="aspect-[3/4] bg-smoke animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filtered.map((artist, i) => (
              <Link
                key={artist.id}
                to={`/artists/${artist.id}`}
                className="group relative aspect-[3/4] overflow-hidden bg-smoke"
              >
                {artist.image_url ? (
                  <img
                    src={artist.image_url}
                    alt={artist.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className={`w-full h-full bg-gradient-to-br ${gradients[i % gradients.length]}`} />
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="font-display text-3xl text-white group-hover:text-gold-400 transition-colors leading-none">
                    {artist.name}
                  </h3>
                  <p className="font-mono text-xs text-white/50 mt-1 tracking-widest">{artist.genre}</p>

                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white/60 text-xs leading-relaxed mb-3 line-clamp-2">{artist.bio}</p>
                    <div className="flex items-center gap-2 font-mono text-xs text-gold-400">
                      VIEW PROFILE <ArrowRight size={12} />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-gold-500/50 transition-all duration-300" />

                {artist.streams && (
                  <div className="absolute top-4 right-4 bg-black/60 border border-gold-500/30 px-2 py-1">
                    <span className="font-mono text-xs text-gold-400">{artist.streams}</span>
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}

        {filtered.length === 0 && !loading && (
          <div className="text-center py-24">
            <p className="font-mono text-white/30 text-sm tracking-widest">NO ARTISTS FOUND</p>
          </div>
        )}
      </section>
    </div>
  );
}
