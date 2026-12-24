import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Thumbs } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/thumbs';
import { getImageUrl, getProductImages } from '@/entities/product';
import styles from './ProductGallery.module.css';

const ProductGallery = ({ product }) => {
    const [thumbsSwiper, setThumbsSwiper] = useState(null);

    const images = getProductImages(product);
    const hasImages = images.length > 0;
    const slides = hasImages ? images.map((image) => image.path) : [null];

    return (
        <div className={styles.gallery}>
            <Swiper
                className={styles.mainSwiper}
                modules={[Thumbs]}
                thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
                spaceBetween={16}
            >
                {slides.map((path, index) => (
                    <SwiperSlide key={path ?? `fallback-${index}`}>
                        <div className={styles.mainSlide}>
                            <img src={getImageUrl(path)} alt={product.name} />
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            {slides.length > 1 && (
                <Swiper
                    className={styles.thumbsSwiper}
                    modules={[Thumbs]}
                    onSwiper={setThumbsSwiper}
                    slidesPerView={4}
                    spaceBetween={12}
                    watchSlidesProgress
                >
                    {slides.map((path, index) => (
                        <SwiperSlide key={path ?? `thumb-${index}`}>
                            <div className={styles.thumb}>
                                <img src={getImageUrl(path)} alt={`${product.name} — фото ${index + 1}`} />
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            )}
        </div>
    );
};

export default ProductGallery;
