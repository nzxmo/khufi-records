import { useState, useEffect } from 'react';
import { Users, Music, Newspaper, Mail, Plus, Trash2, Edit2, LogOut, X, Save } from 'lucide-react';
import axios from 'axios';

const API = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const TABS = [
  { id: 'artists', label: 'ARTISTS', Icon: Users },
  { id: 'releases', label: 'RELEASES', Icon: Music },
  { id: 'news', label: 'NEWS', Icon: Newspaper },
  { id: 'messages', label: 'MESSAGES', Icon: Mail },
];

// ── Simple JWT auth check ──────────────────────────────────────────────────
function useAuth() {
  const [authed, setAuthed] = useState(!!localStorage.getItem('khufi_token'));
  const login = async (pass) => {
    try {
      const r = await axios.post(`${API}/auth/login`, { password: pass });
      localStorage.setItem('khufi_token', r.data.token);
      axios.defaults.headers.common['Authorization'] = `Bearer ${r.data.token}`;
      setAuthed(true);
      return true;
    } catch { return false; }
  };
  const logout = () => { localStorage.removeItem('khufi_token'); setAuthed(false); };
  return { authed, login, logout };
}

// ── Login screen ───────────────────────────────────────────────────────────
function LoginScreen({ onLogin }) {
  const [pass, setPass] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true);
    const ok = await onLogin(pass);
    if (!ok) { setError(true); setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-obsidian px-6">
      <div className="w-full max-w-sm">
        <div className="flex items-center gap-3 justify-center mb-10">
          <div className="w-10 h-10 border-2 border-gold-500 flex items-center justify-center">
            <span className="font-display text-gold-500">K</span>
          </div>
          <span className="font-display text-3xl tracking-widest">KHUFI ADMIN</span>
        </div>

        <div className="border border-white/10 p-8">
          <label className="font-mono text-[10px] text-white/30 tracking-widest block mb-2">ADMIN PASSWORD</label>
          <input
            type="password"
            value={pass}
            onChange={e => { setPass(e.target.value); setError(false); }}
            onKeyDown={e => e.key === 'Enter' && submit()}
            className="w-full bg-smoke border border-white/10 text-white px-4 py-3 text-sm focus:border-gold-500 focus:outline-none mb-4"
            placeholder="Enter password"
          />
          {error && <p className="font-mono text-xs text-red-400 mb-4 tracking-widest">INCORRECT PASSWORD</p>}
          <button
            onClick={submit}
            disabled={loading}
            className="w-full bg-gold-500 text-black font-mono text-sm tracking-widest py-3 hover:bg-gold-400 transition-colors disabled:opacity-50"
          >
            {loading ? 'CHECKING...' : 'ACCESS PORTAL'}
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Modal for add/edit ─────────────────────────────────────────────────────
function Modal({ title, fields, data, onSave, onClose }) {
  const [form, setForm] = useState(data || {});
  return (
    <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center px-4">
      <div className="bg-charcoal border border-white/10 w-full max-w-md p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-display text-2xl text-white">{title}</h3>
          <button onClick={onClose}><X size={18} className="text-white/50" /></button>
        </div>
        <div className="space-y-4">
          {fields.map(f => (
            <div key={f.key}>
              <label className="font-mono text-[10px] text-white/30 tracking-widest block mb-2">{f.label}</label>
              {f.type === 'textarea' ? (
                <textarea
                  rows={3}
                  value={form[f.key] || ''}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full bg-smoke border border-white/10 text-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none resize-none"
                />
              ) : f.type === 'select' ? (
                <select
                  value={form[f.key] || ''}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full bg-smoke border border-white/10 text-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                >
                  {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : (
                <input
                  type={f.type || 'text'}
                  value={form[f.key] || ''}
                  onChange={e => setForm(p => ({ ...p, [f.key]: e.target.value }))}
                  className="w-full bg-smoke border border-white/10 text-white px-3 py-2 text-sm focus:border-gold-500 focus:outline-none"
                />
              )}
            </div>
          ))}
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => onSave(form)}
            className="flex items-center gap-2 bg-gold-500 text-black font-mono text-xs tracking-widest px-5 py-2 hover:bg-gold-400 transition-colors"
          >
            <Save size={13} /> SAVE
          </button>
          <button onClick={onClose} className="border border-white/10 text-white/50 font-mono text-xs tracking-widest px-5 py-2 hover:border-white/30">
            CANCEL
          </button>
        </div>
      </div>
    </div>
  );
}

// ── Main Admin ─────────────────────────────────────────────────────────────
export default function Admin() {
  const { authed, login, logout } = useAuth();
  const [tab, setTab] = useState('artists');
  const [data, setData] = useState({ artists: [], releases: [], news: [], messages: [] });
  const [modal, setModal] = useState(null); // { type, item }
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem('khufi_token');
  const headers = { Authorization: `Bearer ${token}` };

  const load = async () => {
    setLoading(true);
    try {
      const [a, r, n, m] = await Promise.all([
        axios.get(`${API}/artists`, { headers }),
        axios.get(`${API}/releases`, { headers }),
        axios.get(`${API}/news`, { headers }),
        axios.get(`${API}/messages`, { headers }),
      ]);
      setData({ artists: a.data, releases: r.data, news: n.data, messages: m.data });
    } catch (e) {
      if (e.response?.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { if (authed) load(); }, [authed]);

  if (!authed) return <LoginScreen onLogin={login} />;

  // ── CRUD helpers ──
  const save = async (item) => {
    const endpoint = `${API}/${tab}${item.id ? `/${item.id}` : ''}`;
    const method = item.id ? 'put' : 'post';
    await axios[method](endpoint, item, { headers });
    setModal(null);
    load();
  };

  const del = async (id) => {
    if (!confirm('Delete this item?')) return;
    await axios.delete(`${API}/${tab}/${id}`, { headers });
    load();
  };

  // ── Field configs per tab ──
  const fields = {
    artists: [
      { key: 'name', label: 'ARTIST NAME' },
      { key: 'genre', label: 'GENRE' },
      { key: 'bio', label: 'BIO', type: 'textarea' },
      { key: 'image_url', label: 'IMAGE URL' },
      { key: 'instagram', label: 'INSTAGRAM HANDLE' },
    ],
    releases: [
      { key: 'title', label: 'TITLE' },
      { key: 'artist_name', label: 'ARTIST NAME' },
      { key: 'type', label: 'TYPE', type: 'select', options: ['SINGLE', 'EP', 'ALBUM', 'MIXTAPE'] },
      { key: 'cover_url', label: 'COVER IMAGE URL' },
      { key: 'year', label: 'YEAR', type: 'number' },
      { key: 'spotify_url', label: 'SPOTIFY URL' },
      { key: 'apple_url', label: 'APPLE MUSIC URL' },
    ],
    news: [
      { key: 'title', label: 'HEADLINE' },
      { key: 'category', label: 'CATEGORY', type: 'select', options: ['LABEL NEWS', 'ARTIST NEWS', 'EVENTS', 'PRESS', 'MILESTONE', 'BUSINESS'] },
      { key: 'excerpt', label: 'EXCERPT', type: 'textarea' },
      { key: 'content', label: 'FULL CONTENT', type: 'textarea' },
    ],
  };

  const items = data[tab] || [];

  const stats = [
    { label: 'ARTISTS', value: data.artists.length },
    { label: 'RELEASES', value: data.releases.length },
    { label: 'NEWS', value: data.news.length },
    { label: 'MESSAGES', value: data.messages.length },
  ];

  return (
    <div className="min-h-screen pt-16 bg-obsidian">
      {modal && (
        <Modal
          title={`${modal.item ? 'EDIT' : 'NEW'} ${tab.toUpperCase().slice(0, -1)}`}
          fields={fields[tab] || []}
          data={modal.item}
          onSave={save}
          onClose={() => setModal(null)}
        />
      )}

      {/* Admin top bar */}
      <div className="bg-charcoal border-b border-white/10 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 border border-gold-500 flex items-center justify-center">
            <span className="font-display text-gold-500 text-xs">K</span>
          </div>
          <span className="font-mono text-xs tracking-widest text-white/60">KHUFI ADMIN PORTAL</span>
        </div>
        <button onClick={logout} className="flex items-center gap-2 font-mono text-xs text-white/30 hover:text-red-400 transition-colors tracking-widest">
          <LogOut size={13} /> LOGOUT
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-10">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {stats.map(s => (
            <div key={s.label} className="border border-white/10 p-5 bg-charcoal">
              <p className="font-mono text-[10px] text-white/30 tracking-widest">{s.label}</p>
              <p className="font-display text-5xl text-gold-400 mt-2">{s.value}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-8">
          {TABS.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`flex items-center gap-2 font-mono text-xs tracking-widest px-5 py-2 transition-all ${
                tab === id ? 'bg-gold-500 text-black' : 'border border-white/10 text-white/40 hover:text-white'
              }`}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="bg-charcoal border border-white/10">
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
            <h2 className="font-display text-xl text-white">{tab.toUpperCase()}</h2>
            {tab !== 'messages' && (
              <button
                onClick={() => setModal({ item: null })}
                className="flex items-center gap-2 bg-gold-500 text-black font-mono text-xs tracking-widest px-4 py-2 hover:bg-gold-400 transition-colors"
              >
                <Plus size={13} /> ADD NEW
              </button>
            )}
          </div>

          {loading ? (
            <div className="p-12 text-center font-mono text-xs text-white/20 tracking-widest">LOADING...</div>
          ) : items.length === 0 ? (
            <div className="p-12 text-center font-mono text-xs text-white/20 tracking-widest">NO RECORDS FOUND</div>
          ) : (
            <div className="divide-y divide-white/5">
              {items.map((item) => (
                <div key={item.id} className="px-6 py-4 flex items-center justify-between hover:bg-smoke transition-colors">
                  <div>
                    <p className="text-white text-sm font-medium">
                      {item.name || item.title || item.subject || '—'}
                    </p>
                    <p className="font-mono text-xs text-white/30 mt-0.5 tracking-widest">
                      {item.genre || item.type || item.category || item.email || ''}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    {tab !== 'messages' && (
                      <button
                        onClick={() => setModal({ item })}
                        className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/30 hover:border-gold-500 hover:text-gold-400 transition-all"
                      >
                        <Edit2 size={13} />
                      </button>
                    )}
                    <button
                      onClick={() => del(item.id)}
                      className="w-8 h-8 border border-white/10 flex items-center justify-center text-white/30 hover:border-red-500 hover:text-red-400 transition-all"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
