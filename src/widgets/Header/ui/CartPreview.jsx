import { Link } from 'react-router';
import { useCart } from '@/entities/cart';
import { formatPrice, getImageUrl } from '@/entities/product';
import { getProductPath, ROUTES } from '@/shared/config/routes';
import { QuantityStepper, RemoveCartItemButton } from '@/features/cart-item-controls';
import styles from './CartPreview.module.css';

const CartPreview = ({ children }) => {
    const { items, updateQuantity, removeItem, totalPrice } = useCart();

    return (
        <div className={styles.wrapper}>
            {children}
            <div className={styles.panel}>
                <div className={styles.card}>
                    {items.length === 0 ? (
                        <p className={styles.empty}>Корзина пуста</p>
                    ) : (
                        <>
                            <ul className={styles.list}>
                                {items.map((item) => (
                                    <li className={styles.item} key={item.variantId}>
                                        <Link className={styles.imageLink} to={getProductPath(item.slug)}>
                                            <img src={item.image || getImageUrl(null)} alt={item.name} />
                                        </Link>
                                        <div className={styles.info}>
                                            <Link className={styles.name} to={getProductPath(item.slug)}>
                                                {item.name}
                                            </Link>
                                            {item.variantLabel && (
                                                <span className={styles.variant}>{item.variantLabel}</span>
                                            )}
                                            <div className={styles.row}>
                                                <QuantityStepper
                                                    compact
                                                    quantity={item.quantity}
                                                    stock={item.stock}
                                                    onChange={(quantity) => updateQuantity(item.variantId, quantity)}
                                                />
                                                <span className={styles.price}>
                                                    {formatPrice(item.price * item.quantity)}
                                                </span>
                                                <RemoveCartItemButton
                                                    onRemove={() => removeItem(item.variantId)}
                                                />
                                            </div>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className={styles.footer}>
                                <div className={styles.total}>
                                    <span className={styles.totalLabel}>Итого</span>
                                    <span className={styles.totalPrice}>{formatPrice(totalPrice)}</span>
                                </div>
                                <Link className={styles.goToCart} to={ROUTES.CART}>
                                    Перейти в корзину
                                </Link>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CartPreview;
