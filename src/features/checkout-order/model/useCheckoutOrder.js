import { useCallback, useState } from 'react';
import { createOrder } from '@/entities/order';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_PATTERN = /^[+\d][\d\s()-]{6,19}$/;

const BACKEND_FIELD_MAP = {
    customer_name: 'name',
    customer_email: 'email',
    customer_phone: 'phone',
    comment: 'comment',
};

const validate = ({ name, email, phone }) => {
    const errors = {};

    if (!name.trim()) errors.name = 'Укажите имя';
    if (!email.trim()) {
        errors.email = 'Укажите email';
    } else if (!EMAIL_PATTERN.test(email.trim())) {
        errors.email = 'Укажите корректный email';
    }
    if (!phone.trim()) {
        errors.phone = 'Укажите телефон';
    } else if (!PHONE_PATTERN.test(phone.trim())) {
        errors.phone = 'Укажите корректный номер телефона';
    }

    return errors;
};

export function useCheckoutOrder() {
    const [status, setStatus] = useState('idle');
    const [fieldErrors, setFieldErrors] = useState({});
    const [generalError, setGeneralError] = useState(null);
    const [order, setOrder] = useState(null);

    const clearFieldError = useCallback((field) => {
        setFieldErrors((prev) => {
            if (!prev[field]) return prev;

            const next = { ...prev };
            delete next[field];

            return next;
        });
    }, []);

    const submit = useCallback(async ({ name, email, phone, comment, items }) => {
        const errors = validate({ name, email, phone });

        setFieldErrors(errors);
        setGeneralError(null);

        if (Object.keys(errors).length > 0) return null;

        setStatus('submitting');

        try {
            const createdOrder = await createOrder({
                customer_name: name.trim(),
                customer_email: email.trim(),
                customer_phone: phone.trim(),
                comment: comment.trim() || undefined,
                items: items.map(({ variantId, quantity }) => ({
                    variant_id: variantId,
                    quantity,
                })),
            });

            setOrder(createdOrder);
            setStatus('success');

            return createdOrder;
        } catch (error) {
            const response = error?.response;

            if (response?.status === 422 && response.data?.errors) {
                const mappedErrors = {};

                Object.entries(response.data.errors).forEach(([field, messages]) => {
                    const mappedField = BACKEND_FIELD_MAP[field];

                    if (mappedField) mappedErrors[mappedField] = messages[0];
                });

                setFieldErrors(mappedErrors);

                if (Object.keys(mappedErrors).length === 0) {
                    setGeneralError(response.data.message ?? 'Проверьте данные заказа');
                }
            } else if (response?.status === 429) {
                setGeneralError('Слишком много попыток. Попробуйте через минуту.');
            } else if (response?.status === 422) {
                setGeneralError(response.data?.message ?? 'Товар недоступен или недостаточно на складе');
            } else {
                setGeneralError(response?.data?.message ?? 'Не удалось оформить заказ. Попробуйте ещё раз.');
            }

            setStatus('error');

            return null;
        }
    }, []);

    return { status, fieldErrors, generalError, order, submit, clearFieldError };
}
