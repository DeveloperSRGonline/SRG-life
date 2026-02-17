import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Trash2, Calendar, ListChecks, Layers } from 'lucide-react';
import * as cycleApi from '../api/cycles';

export default function CyclesPage() {
    const { projectId } = useOutletContext();
    const [cycles, setCycles] = useState([]);
    const [showNew, setShowNew] = useState(false);
    const [name, setName] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');

    useEffect(() => {
        if (projectId) {
            cycleApi.getCycles(projectId).then((r) => setCycles(r.cycles));
        }
    }, [projectId]);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!name.trim()) return;
        const res = await cycleApi.createCycle({
            projectId,
            name,
            startDate: startDate || null,
            endDate: endDate || null,
        });
        setCycles([res.cycle, ...cycles]);
        setShowNew(false);
        setName('');
        setStartDate('');
        setEndDate('');
    };

    const handleDelete = async (id) => {
        await cycleApi.deleteCycle(id);
        setCycles(cycles.filter((c) => c._id !== id));
    };

    const getStatus = (cycle) => {
        if (!cycle.startDate || !cycle.endDate) return { label: 'Draft', color: '#9ca3af' };
        const now = new Date();
        const start = new Date(cycle.startDate);
        const end = new Date(cycle.endDate);
        if (now < start) return { label: 'Upcoming', color: '#f59e0b' };
        if (now > end) return { label: 'Completed', color: '#22c55e' };
        return { label: 'Active', color: '#3b82f6' };
    };

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-surface-900">Cycles (Sprints)</h2>
                <button onClick={() => setShowNew(true)} className="btn btn-primary text-sm">
                    <Plus size={16} /> New Cycle
                </button>
            </div>

            {showNew && (
                <form onSubmit={handleCreate} className="card p-5 mb-4 space-y-3">
                    <input className="input" autoFocus placeholder="Cycle name (e.g., Sprint 1)" value={name} onChange={(e) => setName(e.target.value)} />
                    <div className="flex gap-3">
                        <div className="flex-1">
                            <label className="text-xs text-surface-500 mb-1 block">Start</label>
                            <input type="date" className="input" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
                        </div>
                        <div className="flex-1">
                            <label className="text-xs text-surface-500 mb-1 block">End</label>
                            <input type="date" className="input" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
                        </div>
                    </div>
                    <div className="flex gap-2">
                        <button type="submit" className="btn btn-primary">Create</button>
                        <button type="button" onClick={() => setShowNew(false)} className="btn btn-ghost">Cancel</button>
                    </div>
                </form>
            )}

            {cycles.length === 0 ? (
                <div className="card p-12 text-center">
                    <Layers size={40} className="mx-auto text-surface-300 mb-3" />
                    <p className="text-surface-500">No cycles yet. Create your first sprint!</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {cycles.map((cycle) => {
                        const status = getStatus(cycle);
                        return (
                            <div key={cycle._id} className="card px-5 py-4 flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                                        <Layers size={20} className="text-purple-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-surface-900">{cycle.name}</p>
                                        <div className="flex items-center gap-3 text-xs text-surface-400 mt-0.5">
                                            {cycle.startDate && (
                                                <span className="flex items-center gap-1">
                                                    <Calendar size={12} />
                                                    {new Date(cycle.startDate).toLocaleDateString()} → {cycle.endDate ? new Date(cycle.endDate).toLocaleDateString() : '...'}
                                                </span>
                                            )}
                                            <span className="flex items-center gap-1">
                                                <ListChecks size={12} /> {cycle.issueCount || 0} issues
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <span className="badge text-xs font-medium" style={{ backgroundColor: status.color + '20', color: status.color }}>
                                        {status.label}
                                    </span>
                                    <button
                                        onClick={() => handleDelete(cycle._id)}
                                        className="p-1.5 rounded text-surface-300 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}


