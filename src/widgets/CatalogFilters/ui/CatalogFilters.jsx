import { useState } from 'react';
import CategoryFilter from './CategoryFilter';
import PillFilter from './PillFilter';
import styles from './CatalogFilters.module.css';

const CatalogFilters = ({
    categories,
    manufacturers,
    colors,
    selectedCategory,
    selectedManufacturer,
    selectedColor,
    activeCount = 0,
    onPickCategory,
    onPickManufacturer,
    onPickColor,
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasParamFilters = manufacturers.length > 0 || colors.length > 0;

    return (
        <div className={styles.wrapper}>
            <button
                type="button"
                className={styles.toggleBtn}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
            >
                <span className={styles.toggleLabel}>
                    Фильтры
                    {activeCount > 0 && <span className={styles.badge}>{activeCount}</span>}
                </span>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className={`${isOpen ? styles.isOpen : ''}`}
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
            </button>
            <div className={`${styles.filterWrapper} ${isOpen ? styles.filtersOpen : ''}`}>
                <div className={styles.categoriesBlock}>
                    <h4>Категории</h4>
                    <CategoryFilter
                        categories={categories}
                        selectedCategory={selectedCategory}
                        onPickCategory={onPickCategory}
                    />
                </div>
                {hasParamFilters && (
                    <div className={styles.filtersBlock}>
                        <div className={styles.line} />
                        <div className={styles.filters}>
                            {manufacturers.length > 0 && (
                                <PillFilter
                                    title="Производитель"
                                    items={manufacturers}
                                    selected={selectedManufacturer}
                                    onPick={onPickManufacturer}
                                    getKey={(manufacturer) => manufacturer.slug}
                                    getLabel={(manufacturer) => manufacturer.name}
                                />
                            )}
                            {colors.length > 0 && (
                                <PillFilter
                                    title="Цвет"
                                    items={colors}
                                    selected={selectedColor}
                                    onPick={onPickColor}
                                    getKey={(color) => color}
                                    getLabel={(color) => color}
                                />
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CatalogFilters;
