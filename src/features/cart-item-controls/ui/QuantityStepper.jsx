import styles from './CartItemControls.module.css';

const QuantityStepper = ({ quantity, stock, onChange, compact = false }) => (
    <div className={`${styles.stepper} ${compact ? styles.stepperCompact : ''}`}>
        <button
            type="button"
            className={styles.stepperBtn}
            onClick={() => onChange(quantity - 1)}
            disabled={quantity <= 1}
            aria-label="Уменьшить количество"
        >
            −
        </button>
        <span className={styles.stepperValue}>{quantity}</span>
        <button
            type="button"
            className={styles.stepperBtn}
            onClick={() => onChange(quantity + 1)}
            disabled={quantity >= stock}
            aria-label="Увеличить количество"
        >
            +
        </button>
    </div>
);

export default QuantityStepper;
