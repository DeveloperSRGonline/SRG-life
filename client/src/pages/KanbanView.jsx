import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import useIssueStore from '../stores/issueStore';

export default function KanbanView() {
    const { states, projectId } = useOutletContext();
    const { issues, createIssue, updateIssue, deleteIssue } = useIssueStore();
    const [addingTo, setAddingTo] = useState(null);
    const [newTitle, setNewTitle] = useState('');
    const [draggedIssue, setDraggedIssue] = useState(null);

    const handleCreate = async (stateId) => {
        if (!newTitle.trim()) return;
        await createIssue({ projectId, title: newTitle.trim(), stateId });
        setNewTitle('');
        setAddingTo(null);
    };

    const handleDragStart = (e, issue) => {
        setDraggedIssue(issue);
        e.dataTransfer.effectAllowed = 'move';
        e.target.style.opacity = '0.5';
    };

    const handleDragEnd = (e) => {
        e.target.style.opacity = '1';
        setDraggedIssue(null);
    };

    const handleDrop = async (e, stateId) => {
        e.preventDefault();
        if (draggedIssue && (draggedIssue.stateId?._id || draggedIssue.stateId) !== stateId) {
            await updateIssue(draggedIssue._id, { stateId });
        }
        setDraggedIssue(null);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.dataTransfer.dropEffect = 'move';
    };

    const priorityColors = {
        urgent: '#dc2626', high: '#ea580c', medium: '#ca8a04', low: '#2563eb', none: '#9ca3af',
    };

    return (
        <div className="h-full overflow-x-auto">
            <div className="flex gap-4 p-4 md:p-6 min-w-max h-full">
                {states.map((state) => {
                    const stateIssues = issues.filter(
                        (i) => (i.stateId?._id || i.stateId) === state._id
                    );

                    return (
                        <div
                            key={state._id}
                            className="w-72 flex flex-col bg-surface-50 rounded-xl border border-surface-200"
                            onDragOver={handleDragOver}
                            onDrop={(e) => handleDrop(e, state._id)}
                        >
                            {/* Column header */}
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-surface-200">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: state.color }} />
                                <span className="text-sm font-semibold text-surface-700">{state.name}</span>
                                <span className="ml-auto text-xs text-surface-400 bg-surface-200 px-1.5 py-0.5 rounded-full">
                                    {stateIssues.length}
                                </span>
                                <button
                                    onClick={() => { setAddingTo(state._id); setNewTitle(''); }}
                                    className="p-1 rounded hover:bg-surface-200 text-surface-400 hover:text-surface-600"
                                >
                                    <Plus size={16} />
                                </button>
                            </div>

                            {/* Cards */}
                            <div className="flex-1 overflow-y-auto p-2 space-y-2 scrollbar-thin">
                                {addingTo === state._id && (
                                    <form
                                        onSubmit={(e) => { e.preventDefault(); handleCreate(state._id); }}
                                        className="bg-white rounded-lg border border-primary-200 p-3 shadow-sm"
                                    >
                                        <input
                                            autoFocus
                                            className="w-full text-sm outline-none placeholder-surface-400"
                                            placeholder="Issue title..."
                                            value={newTitle}
                                            onChange={(e) => setNewTitle(e.target.value)}
                                            onBlur={() => { if (!newTitle.trim()) setAddingTo(null); }}
                                            onKeyDown={(e) => e.key === 'Escape' && setAddingTo(null)}
                                        />
                                    </form>
                                )}

                                {stateIssues.map((issue) => (
                                    <div
                                        key={issue._id}
                                        draggable
                                        onDragStart={(e) => handleDragStart(e, issue)}
                                        onDragEnd={handleDragEnd}
                                        className="bg-white rounded-lg border border-surface-200 p-3 cursor-grab active:cursor-grabbing hover:border-primary-200 hover:shadow-md transition-all group"
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <p className="text-sm font-medium text-surface-800 leading-snug">{issue.title}</p>
                                            <button
                                                onClick={() => deleteIssue(issue._id)}
                                                className="p-1 rounded text-surface-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-2 mt-2">
                                            <span className="text-xs text-surface-400 font-mono">#{issue.sequenceId}</span>
                                            <div
                                                className="w-2 h-2 rounded-full"
                                                style={{ backgroundColor: priorityColors[issue.priority || 'none'] }}
                                                title={issue.priority}
                                            />
                                            {issue.dueDate && (
                                                <span className="ml-auto text-xs text-surface-400">
                                                    {new Date(issue.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
