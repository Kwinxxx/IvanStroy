import { Link } from 'react-router';
import { getProductPath } from '@/shared/config/routes';
import { formatPrice, getImageUrl, getMinPrice, getProductImages } from '../lib';
import styles from './ProductCard.module.css';

const ProductCard = ({ product, action }) => {
    const images = getProductImages(product);
    const mainImage = images[0];
    const price = getMinPrice(product);

    return (
        <article className={styles.cardWrapper}>
            <Link className={styles.cardLink} to={getProductPath(product.slug)}>
                <img src={getImageUrl(mainImage?.path)} alt={product.name} />
                <h4 className={styles.cardTitle} title={product.name}>{product.name}</h4>
                <h3 className={styles.cardPrice}>{formatPrice(price)}</h3>
            </Link>
            {action}
        </article>
    );
};

export default ProductCard;
