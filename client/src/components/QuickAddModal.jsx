import { useState } from 'react';
import { X, AlertCircle } from 'lucide-react';
import useIssueStore from '../stores/issueStore';
import useProjectStore from '../stores/projectStore';

const PRIORITIES = ['none', 'low', 'medium', 'high', 'urgent'];

export default function QuickAddModal({ onClose }) {
    const { projects, currentProject } = useProjectStore();
    const { createIssue } = useIssueStore();
    const [title, setTitle] = useState('');
    const [priority, setPriority] = useState('none');
    const [projectId, setProjectId] = useState(currentProject?._id || projects[0]?._id || '');
    const [dueDate, setDueDate] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!title.trim()) { setError('Title is required'); return; }
        if (!projectId) { setError('Select a project'); return; }
        setLoading(true);
        try {
            await createIssue({ projectId, title: title.trim(), priority, dueDate: dueDate || null });
            onClose();
        } catch {
            setError('Failed to create issue');
        }
        setLoading(false);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
            <div className="relative w-full max-w-md bg-white rounded-t-2xl md:rounded-2xl shadow-2xl p-6 animate-slide-up">
                <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-bold text-surface-900">Quick Add Issue</h2>
                    <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-400">
                        <X size={20} />
                    </button>
                </div>

                {error && (
                    <div className="flex items-center gap-2 p-3 mb-4 bg-red-50 text-red-600 text-sm rounded-lg">
                        <AlertCircle size={16} /> {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        autoFocus
                        className="input text-base"
                        placeholder="Issue title..."
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                    />

                    <select
                        className="input"
                        value={projectId}
                        onChange={(e) => setProjectId(e.target.value)}
                    >
                        <option value="">Select project</option>
                        {projects.map((p) => (
                            <option key={p._id} value={p._id}>{p.emoji} {p.name}</option>
                        ))}
                    </select>

                    <div className="flex gap-3">
                        <select className="input flex-1" value={priority} onChange={(e) => setPriority(e.target.value)}>
                            {PRIORITIES.map((p) => (
                                <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                            ))}
                        </select>
                        <input
                            type="date"
                            className="input flex-1"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn btn-primary w-full py-3 text-base"
                    >
                        {loading ? 'Creating...' : 'Create Issue'}
                    </button>
                </form>

                <p className="text-center text-xs text-surface-400 mt-3">
                    <kbd className="px-1.5 py-0.5 bg-surface-100 rounded text-surface-500 font-mono">Ctrl+K</kbd> to open anytime
                </p>
            </div>
        </div>
    );
}
