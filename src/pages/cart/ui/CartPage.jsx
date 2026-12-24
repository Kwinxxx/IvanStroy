import { useState } from 'react';
import { Link } from 'react-router';
import { getItemsCountLabel, useCart } from '@/entities/cart';
import { CheckoutModal } from '@/features/checkout-order';
import Breadcrumbs from '@/shared/ui/Breadcrumbs';
import { ROUTES } from '@/shared/config/routes';
import CartItems from '@/widgets/CartItems';
import CartSummary from '@/widgets/CartSummary';
import styles from './CartPage.module.css';

const CartPage = () => {
    const { items, removeItem, updateQuantity, clearCart, totalCount, totalPrice } = useCart();
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [lastOrder, setLastOrder] = useState(null);

    const breadcrumbs = [
        { label: 'Каталог', to: ROUTES.CATALOG },
        { label: 'Корзина' },
    ];

    const isEmpty = items.length === 0;

    function handleOrderSuccess(order) {
        setLastOrder(order);
        clearCart();
    }

    return (
        <section className={styles.cartPage}>
            <Breadcrumbs items={breadcrumbs} />
            <div className={styles.titleRow}>
                <h1 className={styles.title}>Корзина</h1>
                {!isEmpty && (
                    <span className={styles.countBadge}>{getItemsCountLabel(totalCount)}</span>
                )}
            </div>
            {isEmpty ? (
                <div className={styles.emptyState}>
                    {lastOrder ? (
                        <>
                            <p className={styles.successTitle}>Заказ №{lastOrder.id} оформлен</p>
                            <p className={styles.successText}>
                                Мы свяжемся с вами
                                {lastOrder.customer_phone ? ` по телефону ${lastOrder.customer_phone}` : ''}
                                {lastOrder.customer_phone && lastOrder.customer_email ? ' или' : ''}
                                {lastOrder.customer_email ? ` по email ${lastOrder.customer_email}` : ''} для
                                подтверждения.
                            </p>
                        </>
                    ) : (
                        <p>Корзина пуста</p>
                    )}
                    <Link className={styles.actionLink} to={ROUTES.CATALOG}>Перейти в каталог</Link>
                </div>
            ) : (
                <div className={styles.content}>
                    <CartItems
                        items={items}
                        onQuantityChange={updateQuantity}
                        onRemove={removeItem}
                    />
                    <CartSummary
                        totalCount={totalCount}
                        totalPrice={totalPrice}
                        onCheckout={() => setIsCheckoutOpen(true)}
                    />
                </div>
            )}
            {isCheckoutOpen && (
                <CheckoutModal
                    items={items}
                    totalCount={totalCount}
                    totalPrice={totalPrice}
                    onClose={() => setIsCheckoutOpen(false)}
                    onSuccess={handleOrderSuccess}
                />
            )}
        </section>
    );
};

export default CartPage;
