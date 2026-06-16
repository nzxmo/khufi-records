import { Link } from 'react-router-dom';
import { Share2, Radio, Tv2, Music2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 border-2 border-gold-500 flex items-center justify-center">
                <span className="font-display text-gold-500 leading-none">K</span>
              </div>
              <span className="font-display text-3xl tracking-widest">KHUFI</span>
            </div>
            <p className="text-white/40 text-sm font-body leading-relaxed max-w-xs">
              East Africa's premier record label. We don't follow trends — we set them.
            </p>
            <div className="flex gap-4 mt-6">
              {[Share2, Radio, Tv2].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/40 hover:border-gold-500 hover:text-gold-400 transition-all"
                >
                  <Icon size={15} />
                </a>
              ))}
              <a
                href="#"
                className="w-9 h-9 border border-white/20 flex items-center justify-center text-white/40 hover:border-gold-500 hover:text-gold-400 transition-all"
              >
                <Music2 size={15} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-gold-500 mb-5">NAVIGATE</h4>
            <ul className="space-y-3">
              {['Home', 'Artists', 'Music', 'News', 'Contact'].map(link => (
                <li key={link}>
                  <Link
                    to={`/${link === 'Home' ? '' : link.toLowerCase()}`}
                    className="text-white/40 text-sm hover:text-white transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono text-xs tracking-widest text-gold-500 mb-5">LEGAL</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Use', 'Publishing Rights', 'A&R Submissions'].map(item => (
                <li key={item}>
                  <a href="#" className="text-white/40 text-sm hover:text-white transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-white/20 tracking-widest">
            © {new Date().getFullYear()} KHUFI RECORDS. ALL RIGHTS RESERVED.
          </p>
          <p className="font-mono text-xs text-white/20">EST. 2024 · NAIROBI, KE</p>
        </div>
      </div>
    </footer>
  );
}
