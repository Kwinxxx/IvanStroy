import { Link } from 'react-router';
import styles from './Breadcrumbs.module.css';

const Breadcrumbs = ({ items = [] }) => {
    if (items.length === 0) return null;

    return (
        <nav className={styles.breadcrumbs} aria-label="Хлебные крошки">
            {items.map((item, index) => {
                const isLast = index === items.length - 1;

                return (
                    <span className={styles.crumb} key={`${item.label}-${index}`}>
                        {item.to && !isLast ? (
                            <Link className={styles.link} to={item.to}>{item.label}</Link>
                        ) : (
                            <span className={styles.current}>{item.label}</span>
                        )}
                        {!isLast && (
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                                <path d="M9 6l6 6l-6 6" />
                            </svg>
                        )}
                    </span>
                );
            })}
        </nav>
    );
};

export default Breadcrumbs;
