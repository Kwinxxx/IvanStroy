export const ATTRIBUTE_LABELS = {
    color: 'Цвет',
    volume: 'Объём',
    weight: 'Вес',
};

export const getImageUrl = (path) => {
    if (!path) return null;

    // API может отдать готовый URL или data: URI — используем как есть
    if (/^(https?:|data:|blob:)/i.test(path)) return path;

    // Иначе в БД лежит относительный путь (products/xxx.jpg),
    // а файл раздаётся Laravel с диска public -> /storage/
    const apiUrl = import.meta.env.VITE_API_URL ?? '';

    return `${apiUrl}/storage/${path.replace(/^\/+/, '')}`;
};

export const getProductImages = (product) => {
    const images = product?.images ?? [];

    return [...images].sort((a, b) => {
        if (a.is_main !== b.is_main) return a.is_main ? -1 : 1;

        return (a.sort_order ?? 0) - (b.sort_order ?? 0);
    });
};

export const getMinPrice = (product) => {
    if (product.variants_min_price !== null && product.variants_min_price !== undefined) {
        return Number(product.variants_min_price);
    }

    const prices = (product.variants ?? [])
        .map((variant) => Number(variant.price))
        .filter((price) => !Number.isNaN(price));

    return prices.length > 0 ? Math.min(...prices) : null;
};

export const formatPrice = (price) => {
    if (price === null || price === undefined || Number.isNaN(Number(price))) {
        return 'Цена по запросу';
    }

    return `${Number(price).toLocaleString('ru-RU')} руб.`;
};

export const getVariantAttributes = (variant) =>
    Object.entries(variant?.attributes ?? {}).filter(([, value]) => value);

export const getVariantAttributesLabel = (variant) =>
    getVariantAttributes(variant)
        .map(([, value]) => value)
        .join(', ');

export const getVariantLabel = (variant) =>
    getVariantAttributesLabel(variant) || variant?.sku || 'Базовый вариант';

export const getVariantCharacteristics = (variant) =>
    getVariantAttributes(variant).map(([key, value]) => ({
        key,
        label: ATTRIBUTE_LABELS[key] ?? key,
        value,
    }));
