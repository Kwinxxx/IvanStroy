import { useState, useEffect } from 'react'
import styles from './Catalog.module.css'
import FILTERS  from '@/shared/mocks/FILTERS.json'

const Catalog = () => {

    const [isOpenCategory, setIsOpenCategory] = useState(null)
    const [isOpenAllCategories, setIsOpenAllCategories] = useState(false)
    const [isTargetItem, setIsTargetItem] = useState(null)

    const colorMap = Object.fromEntries(
        FILTERS.common_colors_palette.map(c => [c.name.toLowerCase(), c.hex])
    );
    console.log(colorMap);
    
    const toggleOpenAllCategory = () => {
        setIsOpenAllCategories(!isOpenAllCategories)
    }

    const toggleAccordeon = (id) => {
        setIsOpenCategory(isOpenCategory === id ? null : id)
    }

    const toggleTargetItem = (obj) => {
        setIsTargetItem(obj)
        console.log(isTargetItem);
    }

    const visibleCategories =  isOpenAllCategories === false ? FILTERS.categories.slice(0, 5) : FILTERS.categories
    const countHideCategories = FILTERS.categories.length - visibleCategories.length
    useEffect(() => {
    }, [isOpenCategory])

    return (
        <section className={styles.catalogWrapper}>
        <h1 className={styles.title}>Каталог</h1>
        <div className={styles.content}>
            <div className={styles.filterWrapper}>
                <h4>Категории</h4>
                <div className={styles.categories}>
                    {visibleCategories.map((item) => (
                        <div className={styles.categoryAccordeon} key={item.id}>
                            <div className={`${styles.category} ${isTargetItem?.id === item.id ? styles.active : ''}`} onClick={item.subcategories ? () => toggleAccordeon(item.id) : () => toggleTargetItem(item)} >
                                <h5>{item.name}</h5>
                                {item.subcategories ? <svg xmlns="http://www.w3.org/2000/svg" className={`${isOpenCategory === item.id ? styles.isOpen : ''}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M6 9l6 6l6 -6" /></svg> : ''}
                            </div>
                            {isOpenCategory === item.id ? 
                            <div className={styles.accordeonContent}>
                                <div className={styles.verticalLine}/>
                                <div className={styles.subcategories}>
                                    { item.subcategories ? item.subcategories.map((itemSubcategory) => (
                                        <div key={itemSubcategory.id} className={`${styles.subcategoryWrapper} ${isTargetItem?.id === itemSubcategory.id ? styles.active : ''}`} onClick={() => toggleTargetItem(itemSubcategory)}>
                                            <h5 className={styles.subcategoryTitle}>{itemSubcategory.name}</h5>
                                            <span className={styles.subcategoryCount}>{itemSubcategory.count}</span>
                                        </div>
                                    )) : ''}
                                </div>
                            </div>
                            : ''}
                        </div>
                    ))}
                </div>
                <div className={styles.showAllCategories} onClick={toggleOpenAllCategory}>
                    <div>{isOpenAllCategories === false ? `еще ${countHideCategories}` : `Закрыть`}</div>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`${isOpenAllCategories ? styles.isOpen : ''}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#93827C" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M6 9l6 6l6 -6" /></svg>
                </div>
                <div className={styles.line}/>
                <div className={styles.filters}>
                    {isTargetItem?.filters?.map((filter) => (
                        <div  key={filter.key} className={styles.filter}>
                            <h4>{filter.label}</h4>
                            <div className={styles.paramsFilter}>
                                {filter?.values?.map((value) => (
                                    <div key={value} className={styles.pill}>{value}</div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
        </section>
    )
}

export default Catalog