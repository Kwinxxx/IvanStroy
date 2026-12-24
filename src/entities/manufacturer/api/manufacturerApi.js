import api from '@/shared/api';

export async function getManufacturers() {
    const response = await api.get('/manufacturers');

    return response.data;
}