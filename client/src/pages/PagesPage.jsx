import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import { Plus, Trash2, FileText, Lock, Unlock, Save, ArrowLeft } from 'lucide-react';
import * as pageApi from '../api/pages';

export default function PagesPage() {
    const { projectId } = useOutletContext();
    const [pages, setPages] = useState([]);
    const [showNew, setShowNew] = useState(false);
    const [title, setTitle] = useState('');
    const [editingPage, setEditingPage] = useState(null);
    const [content, setContent] = useState('');
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (projectId) pageApi.getPages(projectId).then((r) => setPages(r.pages));
    }, [projectId]);

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        const res = await pageApi.createPage({ projectId, title });
        setPages([res.page, ...pages]);
        setShowNew(false);
        setTitle('');
        setEditingPage(res.page);
        setContent('');
    };

    const handleDelete = async (id) => {
        await pageApi.deletePage(id);
        setPages(pages.filter((p) => p._id !== id));
        if (editingPage?._id === id) setEditingPage(null);
    };

    const handleSave = async () => {
        if (!editingPage) return;
        setSaving(true);
        const res = await pageApi.updatePage(editingPage._id, { content });
        setPages(pages.map((p) => (p._id === res.page._id ? res.page : p)));
        setSaving(false);
    };

    const openPage = async (page) => {
        const res = await pageApi.getPage(page._id);
        setEditingPage(res.page);
        setContent(res.page.content || '');
    };

    if (editingPage) {
        return (
            <div className="h-full flex flex-col">
                <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-surface-200 bg-white">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setEditingPage(null)} className="p-1.5 rounded-lg hover:bg-surface-100 text-surface-500">
                            <ArrowLeft size={20} />
                        </button>
                        <h2 className="font-semibold text-surface-900">{editingPage.title}</h2>
                    </div>
                    <button onClick={handleSave} disabled={saving} className="btn btn-primary text-sm">
                        <Save size={16} /> {saving ? 'Saving...' : 'Save'}
                    </button>
                </div>
                <div className="flex-1 p-4 md:p-8">
                    <textarea
                        className="w-full h-full min-h-[400px] p-4 bg-white border border-surface-200 rounded-xl text-surface-800 text-sm leading-relaxed resize-none outline-none focus:border-primary-300 focus:ring-2 focus:ring-primary-100 font-mono"
                        placeholder="Start writing... (Markdown supported)"
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-surface-900">Pages (Wiki)</h2>
                <button onClick={() => setShowNew(true)} className="btn btn-primary text-sm">
                    <Plus size={16} /> New Page
                </button>
            </div>

            {showNew && (
                <form onSubmit={handleCreate} className="card p-5 mb-4 flex items-center gap-3">
                    <input className="input flex-1" autoFocus placeholder="Page title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    <button type="submit" className="btn btn-primary">Create</button>
                    <button type="button" onClick={() => setShowNew(false)} className="btn btn-ghost">Cancel</button>
                </form>
            )}

            {pages.length === 0 ? (
                <div className="card p-12 text-center">
                    <FileText size={40} className="mx-auto text-surface-300 mb-3" />
                    <p className="text-surface-500">No pages yet. Create your first wiki page!</p>
                </div>
            ) : (
                <div className="space-y-2">
                    {pages.map((page) => (
                        <div
                            key={page._id}
                            onClick={() => openPage(page)}
                            className="card px-5 py-4 flex items-center justify-between group cursor-pointer hover:border-primary-200"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                                    <FileText size={20} className="text-blue-600" />
                                </div>
                                <div>
                                    <p className="font-semibold text-surface-900">{page.title}</p>
                                    <p className="text-xs text-surface-400">
                                        Updated {new Date(page.updatedAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                {page.isLocked && <Lock size={14} className="text-surface-400" />}
                                <button
                                    onClick={(e) => { e.stopPropagation(); handleDelete(page._id); }}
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
