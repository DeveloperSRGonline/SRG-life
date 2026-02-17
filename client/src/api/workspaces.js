import api from './client';

export const getWorkspaces = () => api.get('/workspaces').then(r => r.data);
export const createWorkspace = (data) => api.post('/workspaces', data).then(r => r.data);
export const getWorkspace = (slug) => api.get(`/workspaces/${slug}`).then(r => r.data);
