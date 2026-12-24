import { SORTS, SortDropdown } from '@/features/sort-products';
import styles from './CatalogToolbar.module.css';

const CatalogToolbar = ({ activeFilters, selectedSort, onPickSort, onResetFilters }) => (
    <div className={styles.panelWrapper}>
        <div className={styles.showFilters}>
            {activeFilters.map((filter) => (
                <button
                    key={filter.key}
                    type="button"
                    className={styles.activeFilter}
                    onClick={filter.onRemove}
                    title="Убрать фильтр"
                >
                    {filter.label}
                </button>
            ))}
            {activeFilters.length > 0 && (
                <span className={styles.clearAllFilters} onClick={onResetFilters}>
                    Сбросить
                </span>
            )}
        </div>
        <SortDropdown sorts={SORTS} selectedSort={selectedSort} onPickSort={onPickSort} />
    </div>
);

export default CatalogToolbar;
