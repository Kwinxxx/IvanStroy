import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/entities/cart';
import styles from './AddToCartControl.module.css';

const getAvailableVariant = (product) => {
    const variants = product.variants ?? [];

    return variants.find((variant) => variant.stock > 0) ?? variants[0] ?? null;
};

const AddToCartControl = ({ product }) => {
    const { addItem } = useCart();
    const [isAdded, setIsAdded] = useState(false);
    const timerRef = useRef(null);

    const variant = getAvailableVariant(product);
    const stock = variant?.stock ?? 0;
    const isAvailable = Boolean(variant) && stock > 0;

    useEffect(() => () => clearTimeout(timerRef.current), []);

    function addToCart() {
        if (!isAvailable) return;

        addItem({ product, variant, quantity: 1 });
        setIsAdded(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setIsAdded(false), 2000);
    }

    if (!isAvailable) {
        return (
            <button className={`${styles.btn} ${styles.btnDisabled}`} type="button" disabled>
                Нет в наличии
            </button>
        );
    }

    return (
        <button
            className={`${styles.btn} ${isAdded ? styles.btnAdded : ''}`}
            type="button"
            onClick={addToCart}
        >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFBFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12.5 21h-3.926a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.263 1.708" /><path d="M16 19h6" /><path d="M19 16v6" /><path d="M9 11v-5a3 3 0 0 1 6 0v5" /></svg>
            {isAdded ? 'Добавлено' : 'В корзину'}
        </button>
    );
};

export default AddToCartControl;
