import api from './client';

export const getIssues = (projectId, filters = {}) => {
    const params = new URLSearchParams({ projectId, ...filters });
    return api.get(`/issues?${params}`).then(r => r.data);
};
export const createIssue = (data) => api.post('/issues', data).then(r => r.data);
export const getIssue = (id) => api.get(`/issues/${id}`).then(r => r.data);
export const updateIssue = (id, data) => api.patch(`/issues/${id}`, data).then(r => r.data);
export const deleteIssue = (id) => api.delete(`/issues/${id}`).then(r => r.data);
