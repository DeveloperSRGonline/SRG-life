import { create } from 'zustand';
import * as api from '../api/projects';

const useProjectStore = create((set) => ({
    projects: [],
    currentProject: null,

    fetchProjects: async (workspaceId) => {
        const res = await api.getProjects(workspaceId);
        set({ projects: res.projects });
        return res.projects;
    },

    createProject: async (data) => {
        const res = await api.createProject(data);
        set((s) => ({ projects: [res.project, ...s.projects] }));
        return res.project;
    },

    setCurrentProject: (project) => set({ currentProject: project }),

    deleteProject: async (id) => {
        await api.deleteProject(id);
        set((s) => ({ projects: s.projects.filter(p => p._id !== id) }));
    },
}));

export default useProjectStore;
