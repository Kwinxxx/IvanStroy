import { formatPrice, getMinPrice, getVariantLabel } from '@/entities/product';
import { ProductPurchase } from '@/features/product-purchase';
import DeliveryTerms from './DeliveryTerms';
import styles from './ProductInfo.module.css';

const ProductInfo = ({ product, selectedVariant, onSelectVariant }) => {
    const variants = product.variants ?? [];
    const manufacturerName = product.manufacturer?.name;
    const price = selectedVariant ? Number(selectedVariant.price) : getMinPrice(product);
    const stock = selectedVariant?.stock ?? 0;
    const isAvailable = Boolean(selectedVariant) && stock > 0;
    const showVariants = variants.length > 1 || variants.some((variant) => Object.keys(variant.attributes ?? {}).length > 0);

    return (
        <div className={styles.info}>
            {manufacturerName && (
                <p className={styles.manufacturer}>
                    <span className={styles.manufacturerLabel}>производитель:</span> {manufacturerName}
                </p>
            )}
            <h2 className={styles.price}>{formatPrice(price)}</h2>
            <p className={`${styles.availability} ${isAvailable ? styles.availabilityInStock : styles.availabilityOutOfStock}`}>
                <span className={styles.availabilityDot} />
                {isAvailable ? 'В наличии' : 'Нет в наличии'}
            </p>
            {showVariants && (
                <div className={styles.variants}>
                    <span className={styles.variantsLabel}>Вариант</span>
                    <div className={styles.variantsList}>
                        {variants.map((variant) => (
                            <button
                                key={variant.id}
                                type="button"
                                className={`${styles.variantBtn} ${selectedVariant?.id === variant.id ? styles.variantBtnActive : ''} ${variant.stock <= 0 ? styles.variantBtnOutOfStock : ''}`}
                                onClick={() => onSelectVariant(variant)}
                            >
                                {getVariantLabel(variant)}
                            </button>
                        ))}
                    </div>
                </div>
            )}
            <ProductPurchase key={selectedVariant?.id ?? 'empty'} product={product} variant={selectedVariant} />
            <div className={styles.divider} />
            <DeliveryTerms />
        </div>
    );
};

export default ProductInfo;
