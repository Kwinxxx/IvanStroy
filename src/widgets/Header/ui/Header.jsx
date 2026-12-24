import { useState } from "react"
import logoImg from "@/shared/assets/icons/logo.svg"
import styles from "./Header.module.css"
import  { NavLink } from 'react-router'
import { ROUTES } from '@/shared/config/routes'
import { useCart } from '@/entities/cart'
import CartPreview from './CartPreview'

const Header = () => {

    const [isOpen, setIsOpen] = useState(false)
    const { totalCount } = useCart()

    const toggleMenu = () => {
        setIsOpen((prevIsOpen) => !prevIsOpen);
    }

    const closeMenu = () => {
        setIsOpen(false)
    }

    return (
    <header className={styles.header}>
            <div className={styles.fullLogo}>
                <NavLink to={ROUTES.HOME} end>
                    <img src={logoImg} alt="logo" className={styles.headerImgLogo}/>
                </NavLink>
            </div>
            <ul className={styles.nav}>
                <li className={styles.navItem}>
                    <NavLink to={ROUTES.CATALOG}>Каталог</NavLink>
                </li>
                <li className={styles.navItem}>
                    <a href="#delivery">Оплата и доставка</a>
                </li>
                <li className={styles.navItem}>
                    <a href="#certificates">Сертификаты</a>
                </li>
                <li className={styles.navItem}>
                    <a href="#addresses">Адреса магазинов</a>
                </li>
                <li className={styles.navItem}>
                    <CartPreview>
                        <NavLink to={ROUTES.CART} className={styles.cartLink} aria-label="Корзина">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="18"
                                height="18"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className={styles.headerImg}
                            >
                                <path d="M12.5 21h-3.926a3 3 0 0 1 -2.965 -2.544l-1.255 -8.152a2 2 0 0 1 1.977 -2.304h11.339a2 2 0 0 1 1.977 2.304l-.263 1.708" />
                                <path d="M16 19h6" />
                                <path d="M19 16v6" />
                                <path d="M9 11v-5a3 3 0 0 1 6 0v5" />
                            </svg>
                            {totalCount > 0 && <span className={styles.cartBadge}>{totalCount}</span>}
                        </NavLink>
                    </CartPreview>
                </li>
            </ul>
            <div className={styles.connectionWrapper}>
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
                    className="icon icon-tabler icons-tabler-outline icon-tabler-phone-outgoing"
                    className={styles.headerImg}
                >
                    <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2c-8.072 -.49 -14.51 -6.928 -15 -15a2 2 0 0 1 2 -2" />
                    <path d="M15 5h6" />
                    <path d="M18.5 7.5l2.5 -2.5l-2.5 -2.5" />
                </svg>
                <h3 className={styles.highLightText}>+7-905-011-8279</h3>
            </div>

            <div
                className={`${styles.overlay} ${isOpen ? styles.open : ''}`}
                onClick={closeMenu}
            />
            <div
                className={`${styles.navMenuMobile} ${isOpen ? styles.open : ''}`}
                id="mobile-menu"
                >
                <nav className={styles.navMobile} onClick={closeMenu}>
                    <NavLink to={ROUTES.CATALOG}>Каталог</NavLink>
                    <NavLink to={ROUTES.CART}>Корзина{totalCount > 0 ? ` (${totalCount})` : ''}</NavLink>
                    <a href="#delivery">Оплата и доставка</a>
                    <a href="#certificates">Сертификаты</a>
                    <a href="#addresses">Адреса магазинов</a>
                    <h3 className={styles.highLightText}>+7-905-011-8279</h3>
                </nav>
            </div>
            <button
                className={`${styles.burgerMenu} ${isOpen ? styles.open : ''}`}
                onClick={toggleMenu}
                type="button"
            >
                <span></span>
                <span></span>
                <span></span>
            </button>

        </header>
    )
}

export default Header