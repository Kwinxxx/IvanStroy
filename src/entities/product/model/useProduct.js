import { useCallback, useEffect, useState } from 'react';
import { getProduct } from '../api';

const EMPTY_RESULT = {
    key: null,
    product: null,
    error: null,
};

export function useProduct(slug) {
    const [reloadKey, setReloadKey] = useState(0);
    const [result, setResult] = useState(EMPTY_RESULT);

    const requestKey = `${slug}|${reloadKey}`;
    const isLoading = Boolean(slug) && result.key !== requestKey;

    useEffect(() => {
        if (!slug) return;

        const controller = new AbortController();
        let isCancelled = false;

        getProduct(slug, { signal: controller.signal })
            .then((product) => {
                if (isCancelled) return;

                setResult({ key: requestKey, product, error: null });
            })
            .catch((requestError) => {
                if (isCancelled || requestError?.code === 'ERR_CANCELED') return;

                setResult({ key: requestKey, product: null, error: requestError });
            });

        return () => {
            isCancelled = true;
            controller.abort();
        };
    }, [slug, requestKey]);

    const refetch = useCallback(() => {
        setReloadKey((key) => key + 1);
    }, []);

    return {
        product: result.product,
        isLoading,
        error: result.error,
        refetch,
    };
}
