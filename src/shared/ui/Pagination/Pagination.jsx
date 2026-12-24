import styles from './Pagination.module.css';

const Pagination = ({ currentPage, lastPage, onPageChange }) => {
    if (lastPage <= 1) return null;

    const pages = Array.from({ length: lastPage }, (_, index) => index + 1);

    return (
        <div className={styles.pagination}>
            <button
                className={styles.pageBtn}
                type="button"
                disabled={currentPage <= 1}
                onClick={() => onPageChange(currentPage - 1)}
            >
                Назад
            </button>
            {pages.map((pageNumber) => (
                <button
                    key={pageNumber}
                    type="button"
                    className={`${styles.pageBtn} ${pageNumber === currentPage ? styles.activePage : ''}`}
                    onClick={() => onPageChange(pageNumber)}
                >
                    {pageNumber}
                </button>
            ))}
            <button
                className={styles.pageBtn}
                type="button"
                disabled={currentPage >= lastPage}
                onClick={() => onPageChange(currentPage + 1)}
            >
                Вперёд
            </button>
        </div>
    );
};

export default Pagination;
