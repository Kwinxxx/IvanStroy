import api from '@/shared/api';

export async function getProducts(params = {}, config = {}) {
    const response = await api.get('/products', {
        params,
        ...config,
    });

    return response.data;
}

export async function getProduct(slug, config = {}) {
    const response = await api.get(`/products/${encodeURIComponent(slug)}`, config);

    return response.data;
}