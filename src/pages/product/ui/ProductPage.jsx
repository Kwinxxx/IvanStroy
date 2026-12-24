import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { useProduct } from '@/entities/product';
import Breadcrumbs from '@/shared/ui/Breadcrumbs';
import { ROUTES } from '@/shared/config/routes';
import ProductGallery from '@/widgets/ProductGallery';
import ProductInfo from '@/widgets/ProductInfo';
import ProductTabs from '@/widgets/ProductTabs';
import styles from './ProductPage.module.css';

const ProductPage = () => {
    const { slug } = useParams();
    const { product, isLoading, error, refetch } = useProduct(slug);
    const [selectedVariantId, setSelectedVariantId] = useState(null);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    if (isLoading) {
        return <div className={styles.stateMessage}>Загрузка товара…</div>;
    }

    if (error) {
        const isNotFound = error?.response?.status === 404;

        return (
            <div className={styles.stateMessage}>
                <p>{isNotFound ? 'Товар не найден' : 'Не удалось загрузить товар. Попробуйте ещё раз.'}</p>
                {isNotFound ? (
                    <Link className={styles.actionLink} to={ROUTES.CATALOG}>Вернуться в каталог</Link>
                ) : (
                    <button className={styles.retryBtn} type="button" onClick={refetch}>Повторить</button>
                )}
            </div>
        );
    }

    if (!product) return null;

    const variants = product.variants ?? [];
    const defaultVariant = variants.find((variant) => variant.stock > 0) ?? variants[0] ?? null;
    const selectedVariant = variants.find((variant) => variant.id === selectedVariantId) ?? defaultVariant;

    const category = product.category;
    const breadcrumbs = [
        { label: 'Каталог', to: ROUTES.CATALOG },
        ...(category
            ? [{ label: category.name, to: `${ROUTES.CATALOG}?category=${category.slug}` }]
            : []),
        { label: product.name },
    ];

    return (
        <section className={styles.productPage}>
            <Breadcrumbs items={breadcrumbs} />
            <h1 className={styles.title}>{product.name}</h1>
            <div className={styles.top}>
                <ProductGallery product={product} />
                <ProductInfo
                    product={product}
                    selectedVariant={selectedVariant}
                    onSelectVariant={(variant) => setSelectedVariantId(variant.id)}
                />
            </div>
            <ProductTabs product={product} selectedVariant={selectedVariant} />
        </section>
    );
};

export default ProductPage;
