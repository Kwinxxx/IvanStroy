import { useCallback, useEffect, useMemo, useState } from 'react';
import { getImageUrl, getProductImages, getVariantAttributesLabel } from '@/entities/product';
import { CartContext, CART_STORAGE_KEY } from './cartContext';

const readStoredItems = () => {
    try {
        const raw = localStorage.getItem(CART_STORAGE_KEY);
        const parsed = raw ? JSON.parse(raw) : [];

        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

export const CartProvider = ({ children }) => {
    const [items, setItems] = useState(readStoredItems);

    useEffect(() => {
        try {
            localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
        } catch {
        }
    }, [items]);

    const addItem = useCallback(({ product, variant, quantity = 1 }) => {
        if (!product || !variant) return;

        const image = getProductImages(product)[0]?.path;

        setItems((prevItems) => {
            const existing = prevItems.find((item) => item.variantId === variant.id);

            if (existing) {
                return prevItems.map((item) =>
                    item.variantId === variant.id
                        ? { ...item, quantity: Math.min(item.quantity + quantity, variant.stock) }
                        : item
                );
            }

            return [
                ...prevItems,
                {
                    variantId: variant.id,
                    productId: product.id,
                    slug: product.slug,
                    name: product.name,
                    variantLabel: getVariantAttributesLabel(variant),
                    categoryName: product.category?.name ?? '',
                    price: Number(variant.price),
                    stock: variant.stock,
                    image: image ? getImageUrl(image) : null,
                    quantity: Math.min(quantity, variant.stock),
                },
            ];
        });
    }, []);

    const removeItem = useCallback((variantId) => {
        setItems((prevItems) => prevItems.filter((item) => item.variantId !== variantId));
    }, []);

    const updateQuantity = useCallback((variantId, quantity) => {
        setItems((prevItems) =>
            prevItems.map((item) =>
                item.variantId === variantId
                    ? { ...item, quantity: Math.min(Math.max(1, quantity), item.stock) }
                    : item
            )
        );
    }, []);

    const clearCart = useCallback(() => setItems([]), []);

    const value = useMemo(
        () => ({
            items,
            addItem,
            removeItem,
            updateQuantity,
            clearCart,
            totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
            totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
        }),
        [items, addItem, removeItem, updateQuantity, clearCart]
    );

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
