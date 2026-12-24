import axios from 'axios';

const ADMIN_TOKEN_KEY = 'ivanstroy_admin_token';

const adminApi = axios.create({
    baseURL: `${import.meta.env.VITE_API_URL}/api/admin`,
    headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    },
});

adminApi.interceptors.request.use((config) => {
    const token = getAdminToken();

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

adminApi.interceptors.response.use(
    (response) => response,
    (error) => {
        const isLoginRequest = error?.config?.url?.includes('/login');

        if (error?.response?.status === 401 && !isLoginRequest) {
            clearAdminToken();
            window.dispatchEvent(new Event('admin-unauthorized'));
        }

        return Promise.reject(error);
    }
);

export function getAdminToken() {
    return localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function setAdminToken(token) {
    localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

export function clearAdminToken() {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
}

export default adminApi;