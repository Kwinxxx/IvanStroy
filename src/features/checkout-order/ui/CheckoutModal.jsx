import { useState } from 'react';
import Modal from '@/shared/ui/Modal';
import { getItemsCountLabel } from '@/entities/cart';
import { formatPrice } from '@/entities/product';
import { useCheckoutOrder } from '../model/useCheckoutOrder';
import styles from './CheckoutModal.module.css';

const CheckoutModal = ({ items, totalCount, totalPrice, onClose, onSuccess }) => {
    const { status, fieldErrors, generalError, order, submit, clearFieldError } = useCheckoutOrder();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [comment, setComment] = useState('');

    const isSubmitting = status === 'submitting';
    const isSuccess = status === 'success';

    async function handleSubmit(event) {
        event.preventDefault();

        const createdOrder = await submit({ name, email, phone, comment, items });

        if (createdOrder) onSuccess?.(createdOrder);
    }

    return (
        <Modal isOpen title={isSuccess ? 'Заказ оформлен' : 'Оформление заказа'} onClose={onClose}>
            {isSuccess ? (
                <div className={styles.success}>
                    <p className={styles.successTitle}>Спасибо! Заказ №{order?.id} принят.</p>
                    <p className={styles.successText}>
                        Мы свяжемся с вами по телефону {order?.customer_phone || phone} или email{' '}
                        {order?.customer_email} для подтверждения заказа.
                    </p>
                    <button type="button" className={styles.submitBtn} onClick={onClose}>
                        Закрыть
                    </button>
                </div>
            ) : (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <p className={styles.summary}>
                        {getItemsCountLabel(totalCount)} на сумму {formatPrice(totalPrice)}
                    </p>
                    <label className={styles.field}>
                        <span className={styles.label}>Имя *</span>
                        <input
                            className={`${styles.input} ${fieldErrors.name ? styles.inputError : ''}`}
                            type="text"
                            value={name}
                            onChange={(event) => {
                                setName(event.target.value);
                                clearFieldError('name');
                            }}
                            placeholder="Как к вам обращаться"
                            autoComplete="name"
                            disabled={isSubmitting}
                        />
                        {fieldErrors.name && <span className={styles.fieldError}>{fieldErrors.name}</span>}
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>Email *</span>
                        <input
                            className={`${styles.input} ${fieldErrors.email ? styles.inputError : ''}`}
                            type="email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                clearFieldError('email');
                            }}
                            placeholder="name@example.com"
                            autoComplete="email"
                            disabled={isSubmitting}
                        />
                        {fieldErrors.email && <span className={styles.fieldError}>{fieldErrors.email}</span>}
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>Телефон *</span>
                        <input
                            className={`${styles.input} ${fieldErrors.phone ? styles.inputError : ''}`}
                            type="tel"
                            value={phone}
                            onChange={(event) => {
                                setPhone(event.target.value);
                                clearFieldError('phone');
                            }}
                            placeholder="+7 (900) 000-00-00"
                            autoComplete="tel"
                            inputMode="tel"
                            disabled={isSubmitting}
                        />
                        {fieldErrors.phone && <span className={styles.fieldError}>{fieldErrors.phone}</span>}
                    </label>
                    <label className={styles.field}>
                        <span className={styles.label}>Сообщение</span>
                        <textarea
                            className={`${styles.input} ${styles.textarea}`}
                            value={comment}
                            onChange={(event) => {
                                setComment(event.target.value);
                                clearFieldError('comment');
                            }}
                            placeholder="Необязательно: пожелания к заказу"
                            rows={4}
                            disabled={isSubmitting}
                        />
                        {fieldErrors.comment && <span className={styles.fieldError}>{fieldErrors.comment}</span>}
                    </label>
                    {generalError && <p className={styles.generalError}>{generalError}</p>}
                    <div className={styles.actions}>
                        <button
                            type="button"
                            className={styles.cancelBtn}
                            onClick={onClose}
                            disabled={isSubmitting}
                        >
                            Отмена
                        </button>
                        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                            {isSubmitting ? 'Отправляем…' : 'Подтвердить заказ'}
                        </button>
                    </div>
                </form>
            )}
        </Modal>
    );
};

export default CheckoutModal;
