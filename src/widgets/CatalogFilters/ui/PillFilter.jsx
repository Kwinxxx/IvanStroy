import styles from './CatalogFilters.module.css';

const PillFilter = ({ title, items, selected, onPick, getKey, getLabel }) => (
    <div className={styles.filter}>
        <h4>{title}</h4>
        <div className={styles.paramsFilter}>
            {items.map((item) => {
                const key = getKey(item);

                return (
                    <button
                        key={key}
                        type="button"
                        className={`${styles.pill} ${selected === key ? styles.pickedFilter : ''}`}
                        onClick={() => onPick(key)}
                    >
                        {getLabel(item)}
                    </button>
                );
            })}
        </div>
    </div>
);

export default PillFilter;
