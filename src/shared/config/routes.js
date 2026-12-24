export const ROUTES = {
    HOME: '/',
    CATALOG: '/catalog',
    PRODUCT: '/catalog/:slug',
    CART: '/cart',
    ADMIN: '/admin',
};

export const getProductPath = (slug) => `${ROUTES.CATALOG}/${slug}`;