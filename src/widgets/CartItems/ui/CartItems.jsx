import { Link } from 'react-router';
import { getProductPath, ROUTES } from '@/shared/config/routes';
import { formatPrice, getImageUrl } from '@/entities/product';
import { QuantityStepper, RemoveCartItemButton } from '@/features/cart-item-controls';
import styles from './CartItems.module.css';

const CartItems = ({ items, onQuantityChange, onRemove }) => (
    <div className={styles.itemsColumn}>
        <div className={styles.card}>
            <div className={styles.headerRow}>
                <span>Товар</span>
                <span>Количество</span>
                <span>Сумма</span>
                <span />
            </div>
            <div className={styles.list}>
                {items.map((item) => (
                    <div className={styles.row} key={item.variantId}>
                        <div className={styles.product}>
                            <Link className={styles.imageLink} to={getProductPath(item.slug)}>
                                <img src={item.image || getImageUrl(null)} alt={item.name} />
                            </Link>
                            <div className={styles.productInfo}>
                                <Link className={styles.name} to={getProductPath(item.slug)}>
                                    {item.name}
                                </Link>
                                <span className={styles.subtitle}>
                                    {item.variantLabel || item.categoryName}
                                </span>
                            </div>
                        </div>
                        <div className={styles.controls}>
                            <QuantityStepper
                                quantity={item.quantity}
                                stock={item.stock}
                                onChange={(quantity) => onQuantityChange(item.variantId, quantity)}
                            />
                        </div>
                        <div className={styles.sum}>
                            <span className={styles.sumTotal}>
                                {formatPrice(item.price * item.quantity)}
                            </span>
                            <span className={styles.sumUnit}>{formatPrice(item.price)} / шт.</span>
                        </div>
                        <div className={styles.remove}>
                            <RemoveCartItemButton onRemove={() => onRemove(item.variantId)} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
        <Link className={styles.continueBtn} to={ROUTES.CATALOG}>
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                <path d="M5 12l14 0" />
                <path d="M5 12l6 6" />
                <path d="M5 12l6 -6" />
            </svg>
            Продолжить покупки
        </Link>
    </div>
);

export default CartItems;
