import api from './client';

export const getCycles = (projectId) => api.get(`/cycles?projectId=${projectId}`).then(r => r.data);
export const createCycle = (data) => api.post('/cycles', data).then(r => r.data);
export const updateCycle = (id, data) => api.patch(`/cycles/${id}`, data).then(r => r.data);
export const deleteCycle = (id) => api.delete(`/cycles/${id}`).then(r => r.data);
