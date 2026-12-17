const isDevelopment =
    import.meta.env.MODE === 'development' || import.meta.env.VITE_ON_PREMISE === 'true';

export const API_CONFIG = {
    BASE_URL: isDevelopment
        ? 'http://localhost:5129/api'
        : import.meta.env.VITE_API_URL,
    ENDPOINTS: {
        VALIDAR_CERTIFICADO: '/solicitar-certificados',
    },
    getUrl: (endpoint: string) => {
        const url = new URL(`${API_CONFIG.BASE_URL}${endpoint}`);
        if (!isDevelopment && import.meta.env.VITE_API_KEY) {
            url.searchParams.append('code', import.meta.env.VITE_API_KEY);
        }
        return url.toString();
    },
    OPTIONS: {
        headers: {
            'Content-Type': 'application/json',
        },
    },
};