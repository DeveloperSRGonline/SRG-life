import api from './client';

export const getStates = (projectId) => api.get(`/states?projectId=${projectId}`).then(r => r.data);
export const createState = (data) => api.post('/states', data).then(r => r.data);
export const updateState = (id, data) => api.patch(`/states/${id}`, data).then(r => r.data);
export const deleteState = (id) => api.delete(`/states/${id}`).then(r => r.data);
