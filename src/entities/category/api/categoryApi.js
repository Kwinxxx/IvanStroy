import api from '@/shared/api';

export async function getCategories() {
    const response = await api.get('/categories');

    return response.data;
}