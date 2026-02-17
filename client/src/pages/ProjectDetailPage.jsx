import { useEffect, useState } from 'react';
import { useParams, NavLink, Outlet } from 'react-router-dom';
import { List, LayoutGrid, Calendar, Layers, Package, FileText } from 'lucide-react';
import useProjectStore from '../stores/projectStore';
import useIssueStore from '../stores/issueStore';
import { getStates } from '../api/states';

export default function ProjectDetailPage() {
    const { projectId } = useParams();
    const { projects, setCurrentProject } = useProjectStore();
    const { fetchIssues } = useIssueStore();
    const [states, setStates] = useState([]);

    const project = projects.find((p) => p._id === projectId);

    useEffect(() => {
        if (projectId) {
            setCurrentProject(project || null);
            fetchIssues(projectId);
            getStates(projectId).then((r) => setStates(r.states));
        }
    }, [projectId]);

    const tabClass = ({ isActive }) =>
        `flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${isActive
            ? 'bg-primary-100 text-primary-700'
            : 'text-surface-500 hover:text-surface-700 hover:bg-surface-100'
        }`;

    return (
        <div className="h-full flex flex-col">
            {/* Project header */}
            <div className="border-b border-surface-200 bg-white px-4 md:px-8 pt-4 md:pt-6 pb-3">
                <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">{project?.emoji || '📁'}</span>
                    <div>
                        <h1 className="text-xl font-bold text-surface-900">{project?.name || 'Project'}</h1>
                        <p className="text-xs text-surface-400 font-mono">{project?.identifier}</p>
                    </div>
                </div>
                <div className="flex gap-1 overflow-x-auto scrollbar-thin">
                    <NavLink to={`/project/${projectId}/issues`} className={tabClass}>
                        <List size={16} /> List
                    </NavLink>
                    <NavLink to={`/project/${projectId}/board`} className={tabClass}>
                        <LayoutGrid size={16} /> Board
                    </NavLink>
                    <NavLink to={`/project/${projectId}/calendar`} className={tabClass}>
                        <Calendar size={16} /> Calendar
                    </NavLink>
                    <NavLink to={`/project/${projectId}/cycles`} className={tabClass}>
                        <Layers size={16} /> Cycles
                    </NavLink>
                    <NavLink to={`/project/${projectId}/modules`} className={tabClass}>
                        <Package size={16} /> Modules
                    </NavLink>
                    <NavLink to={`/project/${projectId}/pages`} className={tabClass}>
                        <FileText size={16} /> Pages
                    </NavLink>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                <Outlet context={{ states, projectId }} />
            </div>
        </div>
    );
}
