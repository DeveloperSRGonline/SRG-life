import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, FolderKanban, Layers, FileText, Settings, ChevronLeft, ChevronRight, LogOut, Zap } from 'lucide-react';
import { useState } from 'react';
import useAuthStore from '../../stores/authStore';
import useWorkspaceStore from '../../stores/workspaceStore';
import useProjectStore from '../../stores/projectStore';

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const logout = useAuthStore((s) => s.logout);
    const navigate = useNavigate();
    const { currentWorkspace } = useWorkspaceStore();
    const { projects, currentProject } = useProjectStore();

    const handleLogout = () => { logout(); navigate('/login'); };

    const linkClass = ({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
            ? 'bg-primary-100 text-primary-700 shadow-sm'
            : 'text-surface-500 hover:bg-surface-100 hover:text-surface-800'
        }`;

    return (
        <aside
            className={`hidden md:flex flex-col h-screen bg-white border-r border-surface-200 transition-all duration-300 ${collapsed ? 'w-[68px]' : 'w-[260px]'
                }`}
        >
            {/* Header */}
            <div className="flex items-center justify-between px-4 h-16 border-b border-surface-100">
                {!collapsed && (
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center">
                            <Zap size={18} className="text-white" />
                        </div>
                        <span className="font-bold text-lg bg-gradient-to-r from-primary-600 to-primary-800 bg-clip-text text-transparent">
                            SRG life
                        </span>
                    </div>
                )}
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400 hover:text-surface-600 transition-colors"
                >
                    {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
                </button>
            </div>

            {/* Workspace */}
            {!collapsed && currentWorkspace && (
                <div className="px-4 py-3 border-b border-surface-100">
                    <p className="text-xs font-semibold text-surface-400 uppercase tracking-wider">Workspace</p>
                    <p className="text-sm font-medium text-surface-700 mt-1 truncate">{currentWorkspace.name}</p>
                </div>
            )}

            {/* Nav */}
            <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto scrollbar-thin">
                <NavLink to="/" className={linkClass} title="Dashboard">
                    <LayoutDashboard size={20} />
                    {!collapsed && <span>Dashboard</span>}
                </NavLink>

                {!collapsed && projects.length > 0 && (
                    <div className="pt-4">
                        <p className="px-3 mb-2 text-xs font-semibold text-surface-400 uppercase tracking-wider">Projects</p>
                        {projects.map((p) => (
                            <NavLink
                                key={p._id}
                                to={`/project/${p._id}/issues`}
                                className={linkClass}
                            >
                                <span className="text-lg">{p.emoji || '📁'}</span>
                                <span className="truncate">{p.name}</span>
                            </NavLink>
                        ))}
                    </div>
                )}
            </nav>

            {/* Footer */}
            <div className="px-3 py-3 border-t border-surface-100">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-sm text-surface-500 hover:bg-red-50 hover:text-red-600 transition-all"
                    title="Logout"
                >
                    <LogOut size={20} />
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
}
