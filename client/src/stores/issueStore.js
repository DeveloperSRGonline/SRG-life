import { create } from 'zustand';
import * as api from '../api/issues';

const useIssueStore = create((set) => ({
    issues: [],
    loading: false,

    fetchIssues: async (projectId, filters = {}) => {
        set({ loading: true });
        const res = await api.getIssues(projectId, filters);
        set({ issues: res.issues, loading: false });
        return res.issues;
    },

    createIssue: async (data) => {
        const res = await api.createIssue(data);
        set((s) => ({ issues: [...s.issues, res.issue] }));
        return res.issue;
    },

    updateIssue: async (id, data) => {
        const res = await api.updateIssue(id, data);
        set((s) => ({ issues: s.issues.map(i => i._id === id ? res.issue : i) }));
        return res.issue;
    },

    deleteIssue: async (id) => {
        await api.deleteIssue(id);
        set((s) => ({ issues: s.issues.filter(i => i._id !== id) }));
    },
}));

export default useIssueStore;
