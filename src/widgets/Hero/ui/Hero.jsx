import { useState } from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/pagination';
import styles from "./Hero.module.css"


import img1 from '@/shared/assets/images/slider/image1.jpg';
import img2 from '@/shared/assets/images/slider/image2.png';
import img3 from '@/shared/assets/images/slider/image3.png';

const Hero = () => {

    const slides = [
        {
            id: 1,
            title: "Товары для отделки потолка",
            description: "Все для монтажа и декора",
            mainPicture: img1,
            linkAllItemsTitle: 'Весь потолок',
            breadCrumbs: ['Реечные потолки', 'Плинтуса потолочные', 'Плиты из пенопласта', 'Панели ПВХ', 'Багеты из пенопласта']
        },
        {
            id: 2,
            title: "Товары для отделки потолка1",
            description: "Все для монтажа и декора",
            mainPicture: img2,
            linkAllItemsTitle: 'Весь потолок',
            breadCrumbs: ['Реечные потолки1', 'Плинтуса потолочные', 'Плиты из пенопласта1', 'Панели ПВХ1', 'Багеты из пенопласта1']
        },
        {
            id: 3,
            title: "Товары для отделки потолка2",
            description: "Все для монтажа и декора",
            mainPicture: img3,
            linkAllItemsTitle: 'Весь потолок',
            breadCrumbs: ['Реечные потолки2', 'Плинтуса потолочные2', 'Плиты из пенопласта2', 'Панели ПВХ2', 'Багеты из пенопласта2']
        },
    ]
    const [paginationEl, setPaginationEl] = useState(null);


    return (
        <section className={styles.heroSection}>
                <Swiper
                    modules={[Pagination]}
                    slidesPerView={1}
                    pagination={{
                        el: paginationEl,
                        clickable: true
                    }}
                >
                    {slides.map((slide) => (
                        <SwiperSlide key={slide.id}>
                            <div className={styles.slideCard}>
                                <img className={styles.slideImg} src={slide.mainPicture} alt="img" />
                                <div className={styles.infoWrapper}>
                                    <div className={styles.descriptionWrapper}>
                                        <h1>{slide.title}</h1>
                                        <h3>{slide.description}</h3>
                                    </div>
                                    <div className={styles.breadCrumbsWrapper}>
                                    {slide.breadCrumbs.map((breadCrumb) => (
                                        <div className={styles.breadCrumbWrapper} key={breadCrumb}>
                                            <span>{breadCrumb}</span>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-right">
                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                    <path d="M5 12l14 0" />
                                                    <path d="M15 16l4 -4" />
                                                    <path d="M15 8l4 4" />
                                            </svg>
                                        </div>
                                    ))}
                                    </div>
                                    <div className={styles.linkAllItemsWrapper}>
                                        <span>{slide.linkAllItemsTitle}</span>
                                        <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="24"
                                                height="24"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                className="icon icon-tabler icons-tabler-outline icon-tabler-arrow-narrow-right">
                                                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                                    <path d="M5 12l14 0" />
                                                    <path d="M15 16l4 -4" />
                                                    <path d="M15 8l4 4" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                    <div ref={setPaginationEl} className={styles.customPagination}></div>
                </Swiper>
            </section>
    )
}

export default Hero