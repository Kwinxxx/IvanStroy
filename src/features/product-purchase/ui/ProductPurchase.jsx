import { useEffect, useRef, useState } from 'react';
import { useCart } from '@/entities/cart';
import styles from './ProductPurchase.module.css';

const ProductPurchase = ({ product, variant }) => {
    const { addItem } = useCart();
    const [quantity, setQuantity] = useState(1);
    const [isAdded, setIsAdded] = useState(false);
    const timerRef = useRef(null);

    const stock = variant?.stock ?? 0;
    const isAvailable = Boolean(variant) && stock > 0;

    useEffect(() => () => clearTimeout(timerRef.current), []);

    function decreaseQuantity() {
        setQuantity((prev) => Math.max(1, prev - 1));
    }

    function increaseQuantity() {
        setQuantity((prev) => Math.min(stock, prev + 1));
    }

    function handleAddToCart() {
        if (!isAvailable) return;

        addItem({ product, variant, quantity });
        setIsAdded(true);
        clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => setIsAdded(false), 2000);
    }

    return (
        <div className={styles.purchase}>
            <div className={styles.quantity}>
                <button
                    type="button"
                    className={styles.quantityBtn}
                    onClick={decreaseQuantity}
                    disabled={!isAvailable || quantity <= 1}
                    aria-label="Уменьшить количество"
                >
                    −
                </button>
                <span className={styles.quantityValue}>{quantity}</span>
                <button
                    type="button"
                    className={styles.quantityBtn}
                    onClick={increaseQuantity}
                    disabled={!isAvailable || quantity >= stock}
                    aria-label="Увеличить количество"
                >
                    +
                </button>
            </div>
            <button
                type="button"
                className={`${styles.cartBtn} ${isAdded ? styles.cartBtnAdded : ''}`}
                onClick={handleAddToCart}
                disabled={!isAvailable}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#FFFBFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12.5 21h-3.926a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.263 1.708" /><path d="M16 19h6" /><path d="M19 16v6" /><path d="M9 11v-5a3 3 0 0 1 6 0v5" /></svg>
                {isAvailable ? (isAdded ? 'Добавлено' : 'В корзину') : 'Нет в наличии'}
            </button>
        </div>
    );
};

export default ProductPurchase;
