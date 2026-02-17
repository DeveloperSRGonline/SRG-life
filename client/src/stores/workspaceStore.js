import { create } from 'zustand';
import * as api from '../api/workspaces';

const useWorkspaceStore = create((set, get) => ({
    workspaces: [],
    currentWorkspace: null,

    fetchWorkspaces: async () => {
        const res = await api.getWorkspaces();
        set({ workspaces: res.workspaces });
        if (res.workspaces.length > 0 && !get().currentWorkspace) {
            set({ currentWorkspace: res.workspaces[0] });
        }
        return res.workspaces;
    },

    createWorkspace: async (data) => {
        const res = await api.createWorkspace(data);
        set((s) => ({ workspaces: [res.workspace, ...s.workspaces], currentWorkspace: res.workspace }));
        return res.workspace;
    },

    setCurrentWorkspace: (workspace) => set({ currentWorkspace: workspace }),
}));

export default useWorkspaceStore;
