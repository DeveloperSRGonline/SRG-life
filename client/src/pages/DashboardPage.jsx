import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FolderKanban, Layers, FileText, TrendingUp, Clock } from 'lucide-react';
import useWorkspaceStore from '../stores/workspaceStore';
import useProjectStore from '../stores/projectStore';
import useAuthStore from '../stores/authStore';

export default function DashboardPage() {
    const { user } = useAuthStore();
    const { currentWorkspace, workspaces, createWorkspace } = useWorkspaceStore();
    const { projects, fetchProjects } = useProjectStore();
    const navigate = useNavigate();
    const [showCreateWs, setShowCreateWs] = useState(false);
    const [wsName, setWsName] = useState('');

    const handleCreateWorkspace = async (e) => {
        e.preventDefault();
        if (!wsName.trim()) return;
        const slug = wsName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        await createWorkspace({ name: wsName, slug });
        setShowCreateWs(false);
        setWsName('');
    };

    const greeting = () => {
        const h = new Date().getHours();
        if (h < 12) return 'Good morning';
        if (h < 17) return 'Good afternoon';
        return 'Good evening';
    };

    if (!currentWorkspace) {
        return (
            <div className="flex items-center justify-center h-full p-6">
                <div className="text-center max-w-md">
                    <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                        <FolderKanban size={32} className="text-primary-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-surface-900 mb-2">Create your first workspace</h2>
                    <p className="text-surface-500 mb-6">Workspaces help you organize different areas of your life.</p>
                    <form onSubmit={handleCreateWorkspace} className="space-y-3">
                        <input
                            className="input"
                            placeholder='e.g., "Personal", "Freelance"'
                            value={wsName}
                            onChange={(e) => setWsName(e.target.value)}
                            autoFocus
                        />
                        <button type="submit" className="btn btn-primary w-full py-3">Create Workspace</button>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto p-4 md:p-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-2xl md:text-3xl font-bold text-surface-900">
                    {greeting()}, {user?.name || 'there'} 👋
                </h1>
                <p className="text-surface-500 mt-1">Here's what's happening in <span className="font-medium text-surface-700">{currentWorkspace.name}</span></p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-8">
                {[
                    { label: 'Projects', value: projects.length, icon: FolderKanban, color: 'from-blue-500 to-blue-600' },
                    { label: 'Open Issues', value: '—', icon: TrendingUp, color: 'from-emerald-500 to-emerald-600' },
                    { label: 'Active Cycles', value: '—', icon: Layers, color: 'from-purple-500 to-purple-600' },
                    { label: 'Pages', value: '—', icon: FileText, color: 'from-amber-500 to-amber-600' },
                ].map((stat) => (
                    <div key={stat.label} className="card p-4">
                        <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-3`}>
                            <stat.icon size={20} className="text-white" />
                        </div>
                        <p className="text-2xl font-bold text-surface-900">{stat.value}</p>
                        <p className="text-sm text-surface-500">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Projects */}
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-surface-900">Projects</h2>
                <button
                    onClick={() => navigate('/projects')}
                    className="btn btn-ghost text-sm"
                >
                    View all
                </button>
            </div>

            {projects.length === 0 ? (
                <div className="card p-8 text-center">
                    <p className="text-surface-500 mb-4">No projects yet. Create your first one!</p>
                    <button onClick={() => navigate('/projects')} className="btn btn-primary">
                        <Plus size={18} /> New Project
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                    {projects.slice(0, 6).map((p) => (
                        <button
                            key={p._id}
                            onClick={() => navigate(`/project/${p._id}/issues`)}
                            className="card p-4 text-left hover:border-primary-200 transition-colors cursor-pointer"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <span className="text-2xl">{p.emoji || '📁'}</span>
                                <div>
                                    <p className="font-semibold text-surface-900">{p.name}</p>
                                    <p className="text-xs text-surface-400 font-mono">{p.identifier}</p>
                                </div>
                            </div>
                            {p.description && (
                                <p className="text-sm text-surface-500 line-clamp-2">{p.description}</p>
                            )}
                        </button>
                    ))}
                </div>
            )}

            {/* Workspace Switcher */}
            {workspaces.length > 1 && (
                <div className="mt-8">
                    <h2 className="text-lg font-bold text-surface-900 mb-3">Workspaces</h2>
                    <div className="flex gap-2 flex-wrap">
                        {workspaces.map((ws) => (
                            <button
                                key={ws._id}
                                onClick={() => useWorkspaceStore.getState().setCurrentWorkspace(ws)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${ws._id === currentWorkspace._id
                                        ? 'bg-primary-100 text-primary-700 shadow-sm'
                                        : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
                                    }`}
                            >
                                {ws.name}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
