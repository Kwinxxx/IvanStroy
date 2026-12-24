import adminApi from '@/shared/api/adminApi';


export async function adminLogin(email, password) {
    const response = await adminApi.post('/login', { email, password });

    return response.data;
}

export async function adminLogout() {
    await adminApi.post('/logout');
}

export async function adminMe() {
    const response = await adminApi.get('/me');

    return response.data;
}


export async function fetchCategories() {
    const response = await adminApi.get('/categories');

    return response.data;
}

export async function createCategory(data) {
    const response = await adminApi.post('/categories', data);

    return response.data;
}

export async function updateCategory(id, data) {
    const response = await adminApi.put(`/categories/${id}`, data);

    return response.data;
}

export async function deleteCategory(id) {
    await adminApi.delete(`/categories/${id}`);
}


export async function fetchManufacturers() {
    const response = await adminApi.get('/manufacturers');

    return response.data;
}


export async function fetchProducts(params = {}) {
    const response = await adminApi.get('/products', { params });

    return response.data;
}

export async function fetchProduct(id) {
    const response = await adminApi.get(`/products/${id}`);

    return response.data;
}

export async function createProduct(data) {
    const response = await adminApi.post('/products', data);

    return response.data;
}

export async function updateProduct(id, data) {
    const response = await adminApi.put(`/products/${id}`, data);

    return response.data;
}

export async function deleteProduct(id) {
    await adminApi.delete(`/products/${id}`);
}


export async function uploadProductImage(productId, file, isMain = false) {
    const formData = new FormData();

    formData.append('image', file);
    formData.append('is_main', isMain ? '1' : '0');

    const response = await adminApi.post(`/products/${productId}/images`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
    });

    return response.data;
}

export async function deleteProductImage(imageId) {
    await adminApi.delete(`/images/${imageId}`);
}

export async function setMainProductImage(imageId) {
    const response = await adminApi.patch(`/images/${imageId}`, { is_main: true });

    return response.data;
}


export function getAdminErrorMessage(error, fallback = 'Что-то пошло не так') {
    const response = error?.response;

    if (response?.status === 401) return 'Требуется авторизация: укажите API-токен';
    if (response?.status === 403) return 'Недостаточно прав для выполнения операции';

    const data = response?.data;

    if (data?.errors) {
        const firstError = Object.values(data.errors)?.[0];

        if (Array.isArray(firstError) ? firstError[0] : firstError) {
            return Array.isArray(firstError) ? firstError[0] : firstError;
        }
    }

    return data?.message ?? fallback;
}

export function buildCategoryTree(list) {
    const items = Array.isArray(list) ? list : [];

    if (items.some((item) => Array.isArray(item.children) && item.children.length > 0)) {
        return items;
    }

    const byId = new Map(items.map((item) => [item.id, { ...item, children: [] }]));
    const roots = [];

    byId.forEach((item) => {
        const parent = item.parent_id ? byId.get(item.parent_id) : null;

        if (parent) {
            parent.children.push(item);
        } else {
            roots.push(item);
        }
    });

    return roots;
}

export function flattenCategories(tree, level = 0) {
    const result = [];

    (tree ?? []).forEach((category) => {
        result.push({ ...category, level });

        if (category.children?.length) {
            result.push(...flattenCategories(category.children, level + 1));
        }
    });

    return result;
}
