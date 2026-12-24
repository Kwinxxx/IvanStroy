import { formatPrice } from '@/entities/product';
import styles from './CartSummary.module.css';

const CartSummary = ({ totalCount, totalPrice, onCheckout }) => (
    <aside className={styles.summaryColumn}>
        <div className={styles.summaryCard}>
            <h3 className={styles.title}>Ваш заказ</h3>
            <div className={styles.rows}>
                <div className={styles.row}>
                    <span className={styles.rowLabel}>Товары ({totalCount} шт.)</span>
                    <span className={styles.rowValue}>{formatPrice(totalPrice)}</span>
                </div>
                <div className={styles.row}>
                    <span className={styles.rowLabel}>Доставка</span>
                    <span className={styles.rowValue}>При оформлении</span>
                </div>
            </div>
            <div className={styles.divider} />
            <div className={styles.totalRow}>
                <span className={styles.totalLabel}>Итого</span>
                <span className={styles.totalValue}>{formatPrice(totalPrice)}</span>
            </div>
            <button type="button" className={styles.checkoutBtn} onClick={onCheckout}>
                Оформить заказ
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 12l14 0" />
                    <path d="M15 16l4 -4" />
                    <path d="M15 8l4 4" />
                </svg>
            </button>
        </div>
        <div className={styles.deliveryCard}>
            <span className={styles.deliveryIcon}>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M5 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0" />
                    <path d="M5 17h-2v-11a1 1 0 0 1 1 -1h9v12m-4 0h6m4 0h2v-6h-8m0 -5h5l3 5" />
                </svg>
            </span>
            <div className={styles.deliveryInfo}>
                <h4 className={styles.deliveryTitle}>Доставка</h4>
                <p className={styles.deliveryText}>По Нижнему Новгороду, области и России.</p>
            </div>
        </div>
    </aside>
);

export default CartSummary;
