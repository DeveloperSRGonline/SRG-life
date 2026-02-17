import { NavLink } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Plus, Layers, User } from 'lucide-react';

export default function BottomNav({ onQuickAdd }) {
    const linkClass = ({ isActive }) =>
        `flex flex-col items-center gap-0.5 text-xs font-medium transition-colors ${isActive ? 'text-primary-600' : 'text-surface-400'
        }`;

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-t border-surface-200 px-2 pb-[env(safe-area-inset-bottom)]">
            <div className="flex items-center justify-around h-16">
                <NavLink to="/" className={linkClass}>
                    <LayoutDashboard size={22} />
                    <span>Home</span>
                </NavLink>
                <NavLink to="/projects" className={linkClass}>
                    <FolderKanban size={22} />
                    <span>Projects</span>
                </NavLink>
                <button
                    onClick={onQuickAdd}
                    className="flex items-center justify-center w-12 h-12 -mt-4 rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700 text-white shadow-lg shadow-primary-500/30 transition-transform active:scale-95"
                >
                    <Plus size={26} />
                </button>
                <NavLink to="/cycles" className={linkClass}>
                    <Layers size={22} />
                    <span>Cycles</span>
                </NavLink>
                <NavLink to="/profile" className={linkClass}>
                    <User size={22} />
                    <span>Profile</span>
                </NavLink>
            </div>
        </nav>
    );
}
