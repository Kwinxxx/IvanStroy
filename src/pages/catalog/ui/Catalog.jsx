import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router';
import styles from './Catalog.module.css';
import { getCategories } from '@/entities/category';
import { getManufacturers } from '@/entities/manufacturer';
import { useProducts } from '@/entities/product';
import { DEFAULT_SORT } from '@/features/sort-products';
import CatalogFilters from '@/widgets/CatalogFilters';
import CatalogToolbar from '@/widgets/CatalogToolbar';
import CatalogProducts from '@/widgets/CatalogProducts';

const findCategoryBySlug = (categories, slug) => {
    for (const category of categories) {
        if (category.slug === slug) return category;

        const child = (category.children ?? []).find((item) => item.slug === slug);

        if (child) return child;
    }

    return null;
};

const Catalog = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const categorySlug = searchParams.get('category');

    const [categories, setCategories] = useState([]);
    const [manufacturers, setManufacturers] = useState([]);

    const [selectedManufacturer, setSelectedManufacturer] = useState(null);
    const [selectedColor, setSelectedColor] = useState(null);
    const [selectedSort, setSelectedSort] = useState(DEFAULT_SORT);
    const [page, setPage] = useState(1);

    useEffect(() => {
        let isCancelled = false;

        Promise.all([getCategories(), getManufacturers()])
            .then(([categoriesData, manufacturersData]) => {
                if (isCancelled) return;

                setCategories(Array.isArray(categoriesData) ? categoriesData : []);
                setManufacturers(Array.isArray(manufacturersData) ? manufacturersData : []);
            })
            .catch(() => {
                if (isCancelled) return;

                setCategories([]);
                setManufacturers([]);
            });

        return () => {
            isCancelled = true;
        };
    }, []);

    const selectedCategory = useMemo(
        () => (categorySlug ? findCategoryBySlug(categories, categorySlug) : null),
        [categories, categorySlug]
    );

    const requestParams = useMemo(() => {
        const params = { page };

        if (categorySlug) params.category = categorySlug;
        if (selectedManufacturer) params.manufacturer = selectedManufacturer;
        if (selectedColor) params.color = selectedColor;
        if (selectedSort.value) params.sort = selectedSort.value;

        return params;
    }, [page, categorySlug, selectedManufacturer, selectedColor, selectedSort]);

    const { products, meta, colors, isLoading, error, refetch } = useProducts(requestParams);

    const availableColors = useMemo(() => {
        const mergedColors = new Set(colors);

        if (selectedColor) mergedColors.add(selectedColor);

        return [...mergedColors];
    }, [colors, selectedColor]);

    const activeFilters = [];

    if (categorySlug) {
        activeFilters.push({
            key: 'category',
            label: selectedCategory?.name ?? categorySlug,
            onRemove: () => updateCategoryParam(null),
        });
    }

    if (selectedManufacturer) {
        const manufacturer = manufacturers.find((item) => item.slug === selectedManufacturer);

        activeFilters.push({
            key: 'manufacturer',
            label: manufacturer?.name ?? selectedManufacturer,
            onRemove: () => pickManufacturer(selectedManufacturer),
        });
    }

    if (selectedColor) {
        activeFilters.push({
            key: 'color',
            label: selectedColor,
            onRemove: () => pickColor(selectedColor),
        });
    }

    function updateCategoryParam(slug) {
        const nextParams = new URLSearchParams(searchParams);

        if (slug) {
            nextParams.set('category', slug);
        } else {
            nextParams.delete('category');
        }

        setSearchParams(nextParams, { replace: true });
    }

    function pickCategory(category) {
        const nextSlug = categorySlug === category?.slug ? null : category?.slug ?? null;

        setPage(1);
        updateCategoryParam(nextSlug);
    }

    function pickManufacturer(slug) {
        setSelectedManufacturer((prev) => (prev === slug ? null : slug));
        setPage(1);
    }

    function pickColor(color) {
        setSelectedColor((prev) => (prev === color ? null : color));
        setPage(1);
    }

    function pickSort(sort) {
        setSelectedSort(sort);
        setPage(1);
    }

    function resetFilters() {
        setSelectedManufacturer(null);
        setSelectedColor(null);
        setPage(1);
        updateCategoryParam(null);
    }

    function goToPage(nextPage) {
        if (nextPage < 1 || nextPage > meta.lastPage || nextPage === page) return;

        setPage(nextPage);
    }

    return (
        <section className={styles.catalogWrapper}>
            <h1 className={styles.title}>Каталог</h1>
            <div className={styles.content}>
                <CatalogFilters
                    categories={categories}
                    manufacturers={manufacturers}
                    colors={availableColors}
                    selectedCategory={selectedCategory}
                    selectedManufacturer={selectedManufacturer}
                    selectedColor={selectedColor}
                    activeCount={activeFilters.length}
                    onPickCategory={pickCategory}
                    onPickManufacturer={pickManufacturer}
                    onPickColor={pickColor}
                />
                <div className={styles.cards}>
                    <CatalogToolbar
                        activeFilters={activeFilters}
                        selectedSort={selectedSort}
                        onPickSort={pickSort}
                        onResetFilters={resetFilters}
                    />
                    <CatalogProducts
                        products={products}
                        meta={meta}
                        isLoading={isLoading}
                        error={error}
                        page={page}
                        onPageChange={goToPage}
                        onRefetch={refetch}
                    />
                </div>
            </div>
        </section>
    );
};

export default Catalog;
