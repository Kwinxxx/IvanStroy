import { ProductCard } from '@/entities/product';
import { AddToCartControl } from '@/features/add-to-cart';
import Pagination from '@/shared/ui/Pagination';
import styles from './CatalogProducts.module.css';

const CatalogProducts = ({ products, meta, isLoading, error, page, onPageChange, onRefetch }) => {
    if (isLoading) {
        return <div className={styles.stateMessage}>Загрузка товаров…</div>;
    }

    if (error) {
        return (
            <div className={styles.stateMessage}>
                <p>Не удалось загрузить товары. Попробуйте ещё раз.</p>
                <button className={styles.retryBtn} type="button" onClick={onRefetch}>
                    Повторить
                </button>
            </div>
        );
    }

    if (products.length === 0) {
        return <div className={styles.stateMessage}>Товары не найдены</div>;
    }

    return (
        <>
            <div className={styles.grid}>
                {products.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        action={<AddToCartControl product={product} />}
                    />
                ))}
            </div>
            <Pagination currentPage={page} lastPage={meta.lastPage} onPageChange={onPageChange} />
        </>
    );
};

export default CatalogProducts;
