import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const links = [
  { label: 'HOME', to: '/' },
  { label: 'ARTISTS', to: '/artists' },
  { label: 'MUSIC', to: '/music' },
  { label: 'NEWS', to: '/news' },
  { label: 'CONTACT', to: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-smoke-glass border-b border-white/5' : 'bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 border-2 border-gold-500 flex items-center justify-center">
            <span className="font-display text-gold-500 text-sm leading-none">K</span>
          </div>
          <span className="font-display text-2xl tracking-widest text-white group-hover:text-gold-400 transition-colors">
            KHUFI
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`font-mono text-xs tracking-widest transition-colors ${
                pathname === to
                  ? 'text-gold-400 border-b border-gold-400 pb-0.5'
                  : 'text-white/60 hover:text-white'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Admin / CTA */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/admin"
            className="font-mono text-xs tracking-widest text-gold-500 border border-gold-500 px-4 py-1.5 hover:bg-gold-500 hover:text-black transition-all duration-200"
          >
            ADMIN
          </Link>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-charcoal border-t border-white/10">
          <div className="flex flex-col py-4">
            {links.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className="px-6 py-3 font-mono text-xs tracking-widest text-white/70 hover:text-gold-400 transition-colors"
              >
                {label}
              </Link>
            ))}
            <Link to="/admin" className="mx-6 mt-3 text-center font-mono text-xs tracking-widest text-gold-500 border border-gold-500 py-2">
              ADMIN PORTAL
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
