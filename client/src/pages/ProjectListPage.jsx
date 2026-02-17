import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Trash2 } from 'lucide-react';
import useProjectStore from '../stores/projectStore';
import useWorkspaceStore from '../stores/workspaceStore';

export default function ProjectListPage() {
    const { projects, createProject, deleteProject } = useProjectStore();
    const { currentWorkspace } = useWorkspaceStore();
    const navigate = useNavigate();
    const [showNew, setShowNew] = useState(false);
    const [name, setName] = useState('');
    const [identifier, setIdentifier] = useState('');
    const [emoji, setEmoji] = useState('📁');

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name.trim() || !identifier.trim() || !currentWorkspace) return;
        const project = await createProject({
            workspaceId: currentWorkspace._id,
            name,
            identifier: identifier.toUpperCase(),
            emoji,
        });
        setShowNew(false);
        setName('');
        setIdentifier('');
        navigate(`/project/${project._id}/issues`);
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-8">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold text-surface-900">Projects</h1>
                <button onClick={() => setShowNew(true)} className="btn btn-primary">
                    <Plus size={18} /> New Project
                </button>
            </div>

            {showNew && (
                <div className="card p-6 mb-6">
                    <form onSubmit={handleCreate} className="space-y-4">
                        <div className="flex gap-3">
                            <div className="flex-1">
                                <label className="block text-sm font-medium text-surface-700 mb-1">Project name</label>
                                <input
                                    className="input"
                                    autoFocus
                                    placeholder="My Awesome Project"
                                    value={name}
                                    onChange={(e) => {
                                        setName(e.target.value);
                                        if (!identifier) setIdentifier(e.target.value.replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase());
                                    }}
                                />
                            </div>
                            <div className="w-24">
                                <label className="block text-sm font-medium text-surface-700 mb-1">ID</label>
                                <input
                                    className="input font-mono uppercase"
                                    maxLength={5}
                                    placeholder="PROJ"
                                    value={identifier}
                                    onChange={(e) => setIdentifier(e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex gap-3">
                            <button type="submit" className="btn btn-primary">Create Project</button>
                            <button type="button" onClick={() => setShowNew(false)} className="btn btn-ghost">Cancel</button>
                        </div>
                    </form>
                </div>
            )}

            {projects.length === 0 ? (
                <div className="card p-12 text-center">
                    <p className="text-surface-500 text-lg mb-2">No projects yet</p>
                    <p className="text-surface-400 text-sm">Create your first project to start tracking issues.</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {projects.map((p) => (
                        <div
                            key={p._id}
                            className="card px-5 py-4 flex items-center justify-between cursor-pointer hover:border-primary-200 transition-colors"
                            onClick={() => navigate(`/project/${p._id}/issues`)}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{p.emoji || '📁'}</span>
                                <div>
                                    <p className="font-semibold text-surface-900">{p.name}</p>
                                    <p className="text-xs text-surface-400 font-mono">{p.identifier}</p>
                                </div>
                            </div>
                            <button
                                onClick={(e) => { e.stopPropagation(); deleteProject(p._id); }}
                                className="p-2 rounded-lg text-surface-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                            >
                                <Trash2 size={16} />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
