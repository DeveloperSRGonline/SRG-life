import api from './client';

export const getPages = (projectId) => api.get(`/pages?projectId=${projectId}`).then(r => r.data);
export const createPage = (data) => api.post('/pages', data).then(r => r.data);
export const getPage = (id) => api.get(`/pages/${id}`).then(r => r.data);
export const updatePage = (id, data) => api.patch(`/pages/${id}`, data).then(r => r.data);
export const deletePage = (id) => api.delete(`/pages/${id}`).then(r => r.data);
