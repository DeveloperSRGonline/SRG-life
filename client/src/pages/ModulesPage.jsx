import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Trash2, Package, Calendar } from 'lucide-react';
import * as moduleApi from '../api/modules';

const STATUS_COLORS = {
    backlog: '#9ca3af', planned: '#f59e0b', 'in-progress': '#3b82f6',
    paused: '#8b5cf6', completed: '#22c55e', cancelled: '#ef4444',
};

export default function ModulesPage() {
    const { projectId } = useOutletContext();
    const [modules, setModules] = useState([]);
    const [showNew, setShowNew] = useState(false);
    const [name, setName] = useState('');
    const [description, setDescription] = useState('');

    useEffect(() => {
        if (projectId) moduleApi.getModules(projectId).then((r) => setModules(r.modules));
    }, [projectId]);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        const res = await moduleApi.createModule({ projectId, name, description });
        setModules([res.module, ...modules]);
        setShowNew(false);
        setName('');
        setDescription('');
    };

    const handleDelete = async (id) => {
        await moduleApi.deleteModule(id);
        setModules(modules.filter((m) => m._id !== id));
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-surface-900">Modules (Epics)</h2>
                <button onClick={() => setShowNew(true)} className="btn btn-primary text-sm">
                    <Plus size={16} /> New Module
                </button>
            </div>

            {showNew && (
                <form onSubmit={handleCreate} className="card p-5 mb-4 space-y-3">
                    <input className="input" autoFocus placeholder="Module name (e.g., Launch MVP)" value={name} onChange={(e) => setName(e.target.value)} />
                    <textarea className="input" placeholder="Description (optional)" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} />
                    <div className="flex gap-2">
                        <button type="submit" className="btn btn-primary">Create</button>
                        <button type="button" onClick={() => setShowNew(false)} className="btn btn-ghost">Cancel</button>
                    </div>
                </form>
            )}

            {modules.length === 0 ? (
                <div className="card p-12 text-center">
                    <Package size={40} className="mx-auto text-surface-300 mb-3" />
                    <p className="text-surface-500">No modules yet. Create your first epic!</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {modules.map((mod) => (
                        <div key={mod._id} className="card px-5 py-4 flex items-center justify-between group">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center">
                                    <Package size={20} className="text-orange-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-surface-900">{mod.name}</p>
                                    <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                                        <span>{mod.issueCount || 0} issues</span>
                                        {mod.description && <span className="truncate max-w-[200px]">{mod.description}</span>}
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span
                                    className="badge text-xs font-medium capitalize"
                                    style={{ backgroundColor: (STATUS_COLORS[mod.status] || '#9ca3af') + '20', color: STATUS_COLORS[mod.status] || '#9ca3af' }}
                                >
                                    {mod.status}
                                </span>
                                <button
                                    onClick={() => handleDelete(mod._id)}
                                    className="p-1.5 rounded text-surface-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
