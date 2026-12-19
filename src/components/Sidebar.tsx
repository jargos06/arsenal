import { NavLink } from 'react-router-dom';
import { useArsenal } from '../hooks/useArsenal';

const links = [
  { to: '/', label: 'Bibliothèque', icon: '📚', end: true },
  { to: '/generateur', label: 'Générateur', icon: '⚔️', end: false },
  { to: '/historique', label: 'Historique', icon: '🕘', end: false },
];

export default function Sidebar() {
  const { weapons } = useArsenal();
  const favorites = weapons.filter((w) => w.favorite).length;
  return (
    <aside className="flex w-60 shrink-0 flex-col border-r border-surface-700 bg-surface-900">
      <div className="border-b border-surface-700 px-5 py-6">
        <h1 className="font-display text-xl font-bold tracking-wider text-amber-400">ARSENAL</h1>
        <p className="font-display text-xl font-bold tracking-[0.3em] text-slate-200">FORGE</p>
        <p className="mt-2 text-[11px] text-slate-500">Armes fictives & objets de collection</p>
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-surface-600 text-amber-300' : 'text-slate-400 hover:bg-surface-800 hover:text-slate-200'
              }`
            }
          >
            <span>{link.icon}</span>
            {link.label}
            {link.to === '/' && <span className="ml-auto rounded-full bg-surface-700 px-2 py-0.5 text-[10px] text-slate-400">{weapons.length}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="border-t border-surface-700 p-4 text-xs text-slate-500">
        <p>⭐ {favorites} favori{favorites > 1 ? 's' : ''}</p>
        <p className="mt-1">Stockage local IndexedDB</p>
      </div>
    </aside>
  );
}
