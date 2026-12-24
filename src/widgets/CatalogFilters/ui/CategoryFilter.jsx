import { useState } from 'react';
import styles from './CatalogFilters.module.css';

const CategoryFilter = ({ categories, selectedCategory, onPickCategory }) => {
    const [isOpenCategory, setIsOpenCategory] = useState(null);
    const [isOpenAllCategories, setIsOpenAllCategories] = useState(false);

    const visibleCategories = isOpenAllCategories ? categories : categories.slice(0, 5);
    const countHideCategories = categories.length - visibleCategories.length;

    function toggleOpenAllCategory() {
        setIsOpenAllCategories((prev) => !prev);
    }

    function toggleAccordeon(id) {
        setIsOpenCategory((prev) => (prev === id ? null : id));
    }

    return (
        <>
            <div className={styles.categories}>
                {visibleCategories.map((category) => {
                    const hasChildren = (category.children ?? []).length > 0;
                    const isOpen = isOpenCategory === category.id;

                    return (
                        <div className={styles.categoryAccordeon} key={category.id}>
                            <div
                                className={`${styles.category} ${selectedCategory?.id === category.id ? styles.active : ''}`}
                                onClick={hasChildren ? () => toggleAccordeon(category.id) : () => onPickCategory(category)}
                            >
                                <h5>{category.name}</h5>
                                {hasChildren ? (
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`${isOpen ? styles.isOpen : ''} icon icon-tabler icons-tabler-outline icon-tabler-chevron-down`}
                                        width="24"
                                        height="24"
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    >
                                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                        <path d="M6 9l6 6l6 -6" />
                                    </svg>
                                ) : (
                                    ''
                                )}
                            </div>
                            {hasChildren && isOpen ? (
                                <div className={styles.accordeonContent}>
                                    <div className={styles.verticalLine} />
                                    <div className={styles.subcategories}>
                                        <div
                                            className={`${styles.subcategoryWrapper} ${selectedCategory?.id === category.id ? styles.active : ''}`}
                                            onClick={() => onPickCategory(category)}
                                        >
                                            <h5 className={styles.subcategoryTitle}>Все товары</h5>
                                        </div>
                                        {category.children.map((child) => (
                                            <div
                                                key={child.id}
                                                className={`${styles.subcategoryWrapper} ${selectedCategory?.id === child.id ? styles.active : ''}`}
                                                onClick={() => onPickCategory(child)}
                                            >
                                                <h5 className={styles.subcategoryTitle}>{child.name}</h5>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                ''
                            )}
                        </div>
                    );
                })}
            </div>
            {categories.length > 5 && (
                <div className={styles.showAllCategories} onClick={toggleOpenAllCategory}>
                    <div>{!isOpenAllCategories ? `еще ${countHideCategories}` : 'Закрыть'}</div>
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className={`${isOpenAllCategories ? styles.isOpen : ''} icon icon-tabler icons-tabler-outline icon-tabler-chevron-down`}
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="#93827C"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                        <path d="M6 9l6 6l6 -6" />
                    </svg>
                </div>
            )}
        </>
    );
};

export default CategoryFilter;
