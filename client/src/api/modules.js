import api from './client';

export const getModules = (projectId) => api.get(`/modules?projectId=${projectId}`).then(r => r.data);
export const createModule = (data) => api.post('/modules', data).then(r => r.data);
export const updateModule = (id, data) => api.patch(`/modules/${id}`, data).then(r => r.data);
export const deleteModule = (id) => api.delete(`/modules/${id}`).then(r => r.data);
