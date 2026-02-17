import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Trash2, ChevronRight, AlertTriangle, ArrowUp, ArrowDown, Minus, Flame } from 'lucide-react';
import useIssueStore from '../stores/issueStore';

const priorityConfig = {
    urgent: { icon: Flame, class: 'priority-urgent', label: 'Urgent' },
    high: { icon: ArrowUp, class: 'priority-high', label: 'High' },
    medium: { icon: Minus, class: 'priority-medium', label: 'Medium' },
    low: { icon: ArrowDown, class: 'priority-low', label: 'Low' },
    none: { icon: Minus, class: 'priority-none', label: 'None' },
};

export default function IssueListView() {
    const { states, projectId } = useOutletContext();
    const { issues, createIssue, updateIssue, deleteIssue } = useIssueStore();
    const [newTitle, setNewTitle] = useState('');
    const [showNew, setShowNew] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!newTitle.trim()) return;
        await createIssue({ projectId, title: newTitle.trim() });
        setNewTitle('');
        setShowNew(false);
    };

    const getIdentifier = (issue) => {
        const project = issue.projectId;
        return `#${issue.sequenceId}`;
    };

    // Group by state group
    const grouped = {};
    states.forEach((s) => {
        grouped[s._id] = { state: s, issues: [] };
    });
    issues.forEach((issue) => {
        const sid = issue.stateId?._id || issue.stateId;
        if (grouped[sid]) grouped[sid].issues.push(issue);
    });

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
                <p className="text-sm text-surface-500">{issues.length} issue{issues.length !== 1 ? 's' : ''}</p>
                <button onClick={() => setShowNew(true)} className="btn btn-primary text-sm">
                    <Plus size={16} /> Add Issue
                </button>
            </div>

            {showNew && (
                <form onSubmit={handleCreate} className="card flex items-center gap-3 p-3 mb-4">
                    <input
                        autoFocus
                        className="input flex-1"
                        placeholder="Issue title..."
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                    />
                    <button type="submit" className="btn btn-primary">Create</button>
                    <button type="button" onClick={() => setShowNew(false)} className="btn btn-ghost">Cancel</button>
                </form>
            )}

            <div className="space-y-6">
                {Object.values(grouped).map(({ state, issues: stateIssues }) => (
                    <div key={state._id}>
                        <div className="flex items-center gap-2 mb-2 px-1">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: state.color }} />
                            <span className="text-sm font-semibold text-surface-700">{state.name}</span>
                            <span className="text-xs text-surface-400 bg-surface-100 px-1.5 py-0.5 rounded-full">
                                {stateIssues.length}
                            </span>
                        </div>
                        {stateIssues.length === 0 ? (
                            <div className="text-sm text-surface-400 pl-6 py-2">No issues</div>
                        ) : (
                            <div className="space-y-1">
                                {stateIssues.map((issue) => {
                                    const p = priorityConfig[issue.priority || 'none'];
                                    const PIcon = p.icon;
                                    return (
                                        <div
                                            key={issue._id}
                                            className="card flex items-center gap-3 px-4 py-3 group cursor-pointer hover:border-primary-200"
                                        >
                                            <span className={`badge ${p.class}`}>
                                                <PIcon size={12} />
                                            </span>
                                            <span className="text-xs text-surface-400 font-mono">{getIdentifier(issue)}</span>
                                            <span className="flex-1 text-sm text-surface-800 font-medium truncate">{issue.title}</span>
                                            {issue.dueDate && (
                                                <span className="text-xs text-surface-400">
                                                    {new Date(issue.dueDate).toLocaleDateString()}
                                                </span>
                                            )}
                                            <select
                                                className="text-xs border border-surface-200 rounded px-1.5 py-1 bg-white text-surface-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                                value={issue.stateId?._id || issue.stateId}
                                                onClick={(e) => e.stopPropagation()}
                                                onChange={(e) => updateIssue(issue._id, { stateId: e.target.value })}
                                            >
                                                {states.map((s) => (
                                                    <option key={s._id} value={s._id}>{s.name}</option>
                                                ))}
                                            </select>
                                            <button
                                                onClick={(e) => { e.stopPropagation(); deleteIssue(issue._id); }}
                                                className="p-1 rounded text-surface-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
}
