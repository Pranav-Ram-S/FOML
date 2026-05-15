import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

export const predictScore = (data) => api.post('/predict', data);
export const fetchMetrics = () => api.get('/metrics');
export const fetchTrend = (params) => api.get('/trend', { params });
export const simulateWhatIf = (data) => api.post('/whatif', data);
