import { useCallback, useEffect, useState } from 'react';
import { getProducts } from '../api';

const EMPTY_META = {
    currentPage: 1,
    lastPage: 1,
    perPage: 0,
    total: 0,
};

const EMPTY_RESULT = {
    key: null,
    products: [],
    meta: EMPTY_META,
    colors: [],
    error: null,
};

const mergeColors = (prevColors, products) => {
    const merged = new Set(prevColors);

    products.forEach((product) => {
        (product.variants ?? []).forEach((variant) => {
            const color = variant.attributes?.color;

            if (color) merged.add(color);
        });
    });

    return [...merged];
};

export function useProducts(params = {}) {
    const [reloadKey, setReloadKey] = useState(0);
    const [result, setResult] = useState(EMPTY_RESULT);

    const paramsKey = JSON.stringify(params);
    const requestKey = `${paramsKey}|${reloadKey}`;
    const isLoading = result.key !== requestKey;

    useEffect(() => {
        const controller = new AbortController();
        let isCancelled = false;

        getProducts(JSON.parse(paramsKey), { signal: controller.signal })
            .then((response) => {
                if (isCancelled) return;

                const products = Array.isArray(response?.data) ? response.data : [];

                setResult((prev) => ({
                    key: requestKey,
                    products,
                    meta: {
                        currentPage: response?.current_page ?? 1,
                        lastPage: response?.last_page ?? 1,
                        perPage: response?.per_page ?? 0,
                        total: response?.total ?? 0,
                    },
                    colors: mergeColors(prev.colors, products),
                    error: null,
                }));
            })
            .catch((requestError) => {
                if (isCancelled || requestError?.code === 'ERR_CANCELED') return;

                setResult((prev) => ({
                    ...prev,
                    key: requestKey,
                    products: [],
                    meta: EMPTY_META,
                    error: requestError,
                }));
            });

        return () => {
            isCancelled = true;
            controller.abort();
        };
    }, [paramsKey, requestKey]);

    const refetch = useCallback(() => {
        setReloadKey((key) => key + 1);
    }, []);

    return {
        products: result.products,
        meta: result.meta,
        colors: result.colors,
        isLoading,
        error: result.error,
        refetch,
    };
}
