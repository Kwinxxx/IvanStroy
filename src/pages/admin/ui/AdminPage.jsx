import { useEffect, useState } from 'react';
import { clearAdminToken, getAdminToken, setAdminToken } from '@/shared/api/adminApi';
import { adminLogin, adminLogout, getAdminErrorMessage } from '@/features/admin';
import CategoriesTab from './CategoriesTab';
import ProductsTab from './ProductsTab';
import styles from './AdminPage.module.css';

const ADMIN_EMAIL_KEY = 'ivanstroy_admin_email';

const TABS = [
    { key: 'categories', label: 'Категории' },
    { key: 'products', label: 'Товары' },
];

const AdminPage = () => {
    const [tab, setTab] = useState('categories');
    const [token, setTokenState] = useState(() => getAdminToken() ?? '');
    const [email, setEmail] = useState(() => localStorage.getItem(ADMIN_EMAIL_KEY) ?? '');
    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [loginError, setLoginError] = useState(null);
    const [isLoggingIn, setIsLoggingIn] = useState(false);

    useEffect(() => {
        const handleUnauthorized = () => {
            setTokenState('');
            setLoginError('Сессия истекла. Войдите заново.');
        };

        window.addEventListener('admin-unauthorized', handleUnauthorized);

        return () => window.removeEventListener('admin-unauthorized', handleUnauthorized);
    }, []);

    function updateLoginField(field, value) {
        setLoginForm((prev) => ({ ...prev, [field]: value }));
        setLoginError(null);
    }

    async function handleLogin(event) {
        event.preventDefault();

        const nextEmail = loginForm.email.trim();

        if (!nextEmail || !loginForm.password) {
            setLoginError('Укажите email и пароль');
            return;
        }

        setIsLoggingIn(true);
        setLoginError(null);

        try {
            const data = await adminLogin(nextEmail, loginForm.password);
            const userEmail = data?.user?.email ?? nextEmail;

            setAdminToken(data.token);
            localStorage.setItem(ADMIN_EMAIL_KEY, userEmail);

            setTokenState(data.token);
            setEmail(userEmail);
            setLoginForm({ email: '', password: '' });
        } catch (requestError) {
            setLoginError(getAdminErrorMessage(requestError, 'Не удалось войти'));
        } finally {
            setIsLoggingIn(false);
        }
    }

    async function handleLogout() {
        try {
            await adminLogout();
        } catch {
        }

        clearAdminToken();
        localStorage.removeItem(ADMIN_EMAIL_KEY);
        setTokenState('');
        setEmail('');
    }

    if (!token) {
        return (
            <section className={styles.admin}>
                <div className={styles.loginCard}>
                    <h1 className={styles.title}>Вход в админ-панель</h1>
                    <form className={styles.form} onSubmit={handleLogin} noValidate>
                        <label className={styles.field}>
                            <span className={styles.label}>Email</span>
                            <input
                                className={styles.input}
                                type="email"
                                value={loginForm.email}
                                onChange={(event) => updateLoginField('email', event.target.value)}
                                placeholder="admin@ivanstroy.local"
                                autoComplete="username"
                                disabled={isLoggingIn}
                                autoFocus
                            />
                        </label>
                        <label className={styles.field}>
                            <span className={styles.label}>Пароль</span>
                            <input
                                className={styles.input}
                                type="password"
                                value={loginForm.password}
                                onChange={(event) => updateLoginField('password', event.target.value)}
                                autoComplete="current-password"
                                disabled={isLoggingIn}
                            />
                        </label>
                        {loginError && <p className={styles.loginError}>{loginError}</p>}
                        <button
                            type="submit"
                            className={styles.primaryBtn}
                            disabled={isLoggingIn}
                        >
                            {isLoggingIn ? 'Входим…' : 'Войти'}
                        </button>
                    </form>
                </div>
            </section>
        );
    }

    return (
        <section className={styles.admin}>
            <div className={styles.header}>
                <h1 className={styles.title}>Админ-панель</h1>
                <div className={styles.auth}>
                    {email && <span className={styles.authStatus}>{email}</span>}
                    <button type="button" className={styles.secondaryBtn} onClick={handleLogout}>
                        Выйти
                    </button>
                </div>
            </div>

            <div className={styles.tabs}>
                {TABS.map((item) => (
                    <button
                        key={item.key}
                        type="button"
                        className={`${styles.tab} ${tab === item.key ? styles.tabActive : ''}`}
                        onClick={() => setTab(item.key)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {tab === 'categories' ? <CategoriesTab /> : <ProductsTab />}
        </section>
    );
};

export default AdminPage;
