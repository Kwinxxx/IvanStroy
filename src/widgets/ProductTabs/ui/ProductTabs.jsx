import { useState } from 'react';
import { getVariantCharacteristics } from '@/entities/product';
import styles from './ProductTabs.module.css';

const TABS = [
    { id: 'specs', title: 'Характеристики' },
    { id: 'description', title: 'Описание' },
];

const ProductTabs = ({ product, selectedVariant }) => {
    const [activeTab, setActiveTab] = useState('specs');

    const characteristics = [
        ...(product.manufacturer?.name
            ? [{ key: 'manufacturer', label: 'Производитель', value: product.manufacturer.name }]
            : []),
        ...getVariantCharacteristics(selectedVariant),
    ];

    return (
        <div className={styles.tabsWrapper}>
            <div className={styles.tabsHeader}>
                {TABS.map(({ id, title }) => (
                    <button
                        key={id}
                        type="button"
                        className={`${styles.tabBtn} ${activeTab === id ? styles.tabBtnActive : ''}`}
                        onClick={() => setActiveTab(id)}
                    >
                        {title}
                    </button>
                ))}
            </div>
            {activeTab === 'specs' ? (
                characteristics.length > 0 ? (
                    <div className={styles.specs}>
                        {characteristics.map(({ key, label, value }) => (
                            <div className={styles.specRow} key={key}>
                                <span className={styles.specLabel}>{label}</span>
                                <span className={styles.specValue}>{value}</span>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className={styles.emptyText}>Характеристики не указаны</p>
                )
            ) : (
                <p className={styles.description}>
                    {product.description || 'Описание отсутствует'}
                </p>
            )}
        </div>
    );
};

export default ProductTabs;
