const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

export const API_URL = (configuredApiUrl || 'http://localhost:5000').replace(/\/$/, '');

export const apiUrl = (path) => `${API_URL}${path}`;

