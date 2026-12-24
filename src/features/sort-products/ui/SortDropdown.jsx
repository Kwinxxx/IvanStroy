import { useState } from 'react';
import styles from './SortDropdown.module.css';

const SortDropdown = ({ sorts, selectedSort, onPickSort }) => {
    const [isOpen, setIsOpen] = useState(false);

    function toggleSortFilter() {
        setIsOpen((prev) => !prev);
    }

    function handlePick(event, sort) {
        event.stopPropagation();
        onPickSort(sort);
        setIsOpen(false);
    }

    return (
        <div className={styles.selectDropdown} onClick={toggleSortFilter}>
            <div className={styles.selectedSort}>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-arrows-sort"
                >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M3 9l4 -4l4 4m-4 -4v14" />
                    <path d="M21 15l-4 4l-4 -4m4 4v-14" />
                </svg>
                {selectedSort.title}
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="icon icon-tabler icons-tabler-outline icon-tabler-chevron-down"
                >
                    <path stroke="none" d="M0 0h24v24H0z" fill="none" />
                    <path d="M6 9l6 6l6 -6" />
                </svg>
            </div>
            {isOpen && (
                <div className={styles.sortList}>
                    {sorts.map(({ title, value }) => (
                        <div
                            key={value}
                            className={styles.sortItem}
                            onClick={(event) => handlePick(event, { value, title })}
                        >
                            {title}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SortDropdown;
