import { useCallback, useEffect, useState } from 'react';
import { formatPrice, getImageUrl, getMinPrice, getProductImages } from '@/entities/product';
import { deleteProduct, fetchProducts, getAdminErrorMessage } from '@/features/admin';
import ProductForm from './ProductForm';
import common from './adminCommon.module.css';
import styles from './ProductsTab.module.css';

const PER_PAGE = 20;

const EMPTY_RESULT = { key: -1, products: [], meta: { currentPage: 1, lastPage: 1, total: 0 }, error: null };

const ProductsTab = () => {
    const [reloadKey, setReloadKey] = useState(0);
    const [result, setResult] = useState(EMPTY_RESULT);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [appliedSearch, setAppliedSearch] = useState('');
    const [formProductId, setFormProductId] = useState(undefined);

    const requestKey = JSON.stringify({ page, appliedSearch, reloadKey });
    const isLoading = result.key !== requestKey;
    const { products, meta, error } = result;

    const load = useCallback(() => {
        setReloadKey((key) => key + 1);
    }, []);

    useEffect(() => {
        const { currentPage, search: currentSearch } = JSON.parse(requestKey);
        const params = { page: currentPage, per_page: PER_PAGE };

        if (currentSearch) params.search = currentSearch;

        let isCancelled = false;

        fetchProducts(params)
            .then((response) => {
                if (isCancelled) return;

                const list = Array.isArray(response) ? response : response?.data ?? [];

                setResult({
                    key: requestKey,
                    products: list,
                    meta: {
                        currentPage: response?.current_page ?? currentPage,
                        lastPage: response?.last_page ?? 1,
                        total: response?.total ?? list.length,
                    },
                    error: null,
                });
            })
            .catch((requestError) => {
                if (isCancelled) return;

                setResult({
                    key: requestKey,
                    products: [],
                    meta: EMPTY_RESULT.meta,
                    error: getAdminErrorMessage(requestError, 'Не удалось загрузить товары'),
                });
            });

        return () => {
            isCancelled = true;
        };
    }, [requestKey]);

    function handleSearchSubmit(event) {
        event.preventDefault();
        setPage(1);
        setAppliedSearch(search.trim());
    }

    async function handleDelete(product) {
        if (!window.confirm(`Удалить товар «${product.name}»?`)) return;

        setResult((prev) => ({ ...prev, error: null }));

        try {
            await deleteProduct(product.id);
            load();
        } catch (requestError) {
            setResult((prev) => ({
                ...prev,
                error: getAdminErrorMessage(requestError, 'Не удалось удалить товар'),
            }));
        }
    }

    function closeForm() {
        setFormProductId(undefined);
    }

    return (
        <div>
            <div className={common.toolbar}>
                <span className={common.toolbarTitle}>
                    Товары {meta.total > 0 ? `(${meta.total})` : ''}
                </span>
                <div className={styles.toolbarRight}>
                    <form className={styles.searchForm} onSubmit={handleSearchSubmit}>
                        <input
                            className={common.input}
                            type="search"
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Поиск по названию"
                        />
                        <button type="submit" className={common.secondaryBtn}>
                            Найти
                        </button>
                    </form>
                    <button
                        type="button"
                        className={common.primaryBtn}
                        onClick={() => setFormProductId(null)}
                    >
                        + Товар
                    </button>
                </div>
            </div>

            {error && (
                <p className={common.error} style={{ marginTop: 16 }}>
                    {error}
                </p>
            )}

            {isLoading ? (
                <p className={common.empty}>Загрузка…</p>
            ) : products.length === 0 ? (
                <p className={common.empty}>Товаров пока нет</p>
            ) : (
                <>
                    <div className={styles.tableWrapper}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>Фото</th>
                                    <th>Название</th>
                                    <th>Категория</th>
                                    <th>Цена</th>
                                    <th>Статус</th>
                                    <th />
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product) => {
                                    const image = getProductImages(product)[0];

                                    return (
                                        <tr key={product.id}>
                                            <td>
                                                <img
                                                    className={styles.thumb}
                                                    src={getImageUrl(image?.path)}
                                                    alt=""
                                                />
                                            </td>
                                            <td>
                                                <div className={styles.productName}>{product.name}</div>
                                                <div className={styles.productSlug}>/{product.slug}</div>
                                            </td>
                                            <td>{product.category?.name ?? '—'}</td>
                                            <td className={styles.price}>{formatPrice(getMinPrice(product))}</td>
                                            <td>
                                                <span
                                                    className={`${styles.status} ${
                                                        product.is_active ? styles.statusActive : styles.statusHidden
                                                    }`}
                                                >
                                                    {product.is_active ? 'Активен' : 'Скрыт'}
                                                </span>
                                            </td>
                                            <td>
                                                <div className={styles.rowActions}>
                                                    <button
                                                        type="button"
                                                        className={`${common.secondaryBtn} ${common.smallBtn}`}
                                                        onClick={() => setFormProductId(product.id)}
                                                    >
                                                        Изменить
                                                    </button>
                                                    <button
                                                        type="button"
                                                        className={`${common.dangerBtn} ${common.smallBtn}`}
                                                        onClick={() => handleDelete(product)}
                                                    >
                                                        Удалить
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>

                    {meta.lastPage > 1 && (
                        <div className={styles.pagination}>
                            <button
                                type="button"
                                className={common.secondaryBtn}
                                onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                                disabled={page <= 1}
                            >
                                Назад
                            </button>
                            <span className={styles.pageInfo}>
                                {meta.currentPage} из {meta.lastPage}
                            </span>
                            <button
                                type="button"
                                className={common.secondaryBtn}
                                onClick={() => setPage((prev) => Math.min(meta.lastPage, prev + 1))}
                                disabled={page >= meta.lastPage}
                            >
                                Вперёд
                            </button>
                        </div>
                    )}
                </>
            )}

            {formProductId !== undefined && (
                <ProductForm
                    productId={formProductId}
                    onClose={closeForm}
                    onSaved={load}
                />
            )}
        </div>
    );
};

export default ProductsTab;
