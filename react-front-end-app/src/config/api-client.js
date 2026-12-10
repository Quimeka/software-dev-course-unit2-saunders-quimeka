import axios from 'axios';
import { getTokenFromStorage } from '@services/storageService';

//Base url for API requests
const apiClient = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api' });

//Configuration to add token to the Authorization header for all requests except login and register
apiClient.interceptors.request.use(
	config => {
		if (
			!config.url?.includes('/login') &&
			!config.url?.includes('/register')
		) {
			const token = getTokenFromStorage();
			if (token) {
				config.headers.Authorization = `Bearer ${token}`;
			}
		}
		return config;
	},
	error => Promise.reject(error),
);

export default apiClient;
