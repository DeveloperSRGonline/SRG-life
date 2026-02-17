import { Outlet } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Sidebar from './Sidebar';
import BottomNav from './BottomNav';
import QuickAddModal from '../QuickAddModal';
import useWorkspaceStore from '../../stores/workspaceStore';
import useProjectStore from '../../stores/projectStore';

export default function AppLayout() {
    const [quickAdd, setQuickAdd] = useState(false);
    const { fetchWorkspaces, currentWorkspace } = useWorkspaceStore();
    const { fetchProjects } = useProjectStore();

    useEffect(() => {
        fetchWorkspaces();
    }, []);

    useEffect(() => {
        if (currentWorkspace) {
            fetchProjects(currentWorkspace._id);
        }
    }, [currentWorkspace]);

    // CMD+K shortcut
    useEffect(() => {
        const handleKey = (e) => {
            if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
                e.preventDefault();
                setQuickAdd(true);
            }
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, []);

    return (
        <div className="flex h-screen overflow-hidden bg-surface-50">
            <Sidebar />
            <main className="flex-1 overflow-y-auto pb-20 md:pb-0">
                <Outlet />
            </main>
            <BottomNav onQuickAdd={() => setQuickAdd(true)} />
            {quickAdd && <QuickAddModal onClose={() => setQuickAdd(false)} />}
        </div>
    );
}
