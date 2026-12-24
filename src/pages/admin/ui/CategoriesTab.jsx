import { useCallback, useEffect, useState } from 'react';
import Modal from '@/shared/ui/Modal';
import {
    buildCategoryTree,
    createCategory,
    deleteCategory,
    fetchCategories,
    flattenCategories,
    getAdminErrorMessage,
    updateCategory,
} from '@/features/admin';
import styles from './CategoriesTab.module.css';
import common from './adminCommon.module.css';

const EMPTY_FORM = { name: '', slug: '', parent_id: '' };

const EMPTY_RESULT = { key: -1, categories: [], error: null };

const CategoriesTab = () => {
    const [reloadKey, setReloadKey] = useState(0);
    const [result, setResult] = useState(EMPTY_RESULT);
    const [modal, setModal] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [formError, setFormError] = useState(null);
    const [isSaving, setIsSaving] = useState(false);

    const requestKey = reloadKey;
    const isLoading = result.key !== requestKey;
    const categories = result.categories;
    const error = result.error;

    const load = useCallback(() => {
        setReloadKey((key) => key + 1);
    }, []);

    useEffect(() => {
        let isCancelled = false;

        fetchCategories()
            .then((data) => {
                if (isCancelled) return;

                setResult({ key: requestKey, categories: buildCategoryTree(data), error: null });
            })
            .catch((requestError) => {
                if (isCancelled) return;

                setResult({
                    key: requestKey,
                    categories: [],
                    error: getAdminErrorMessage(requestError, 'Не удалось загрузить категории'),
                });
            });

        return () => {
            isCancelled = true;
        };
    }, [requestKey]);

    const flatCategories = flattenCategories(categories);

    function openCreate(parentId = '') {
        setForm({ ...EMPTY_FORM, parent_id: parentId ? String(parentId) : '' });
        setFormError(null);
        setModal({ mode: 'create', category: null, parentId });
    }

    function openEdit(category) {
        setForm({
            name: category.name ?? '',
            slug: category.slug ?? '',
            parent_id: category.parent_id ? String(category.parent_id) : '',
        });
        setFormError(null);
        setModal({ mode: 'edit', category, parentId: '' });
    }

    function closeModal() {
        if (isSaving) return;

        setModal(null);
        setFormError(null);
    }

    function updateField(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

    async function handleSubmit(event) {
        event.preventDefault();

        if (!form.name.trim()) {
            setFormError('Укажите название категории');
            return;
        }

        setIsSaving(true);
        setFormError(null);

        const payload = {
            name: form.name.trim(),
            slug: form.slug.trim() || undefined,
            parent_id: form.parent_id ? Number(form.parent_id) : null,
        };

        try {
            if (modal.mode === 'create') {
                await createCategory(payload);
            } else {
                await updateCategory(modal.category.id, payload);
            }

            setModal(null);
            await load();
        } catch (requestError) {
            setFormError(getAdminErrorMessage(requestError, 'Не удалось сохранить категорию'));
        } finally {
            setIsSaving(false);
        }
    }

    async function handleDelete(category) {
        const hasChildren = (category.children ?? []).length > 0;
        const confirmText = hasChildren
            ? `Удалить категорию «${category.name}» вместе с подкатегориями?`
            : `Удалить категорию «${category.name}»?`;

        if (!window.confirm(confirmText)) return;

        setResult((prev) => ({ ...prev, error: null }));

        try {
            await deleteCategory(category.id);
            load();
        } catch (requestError) {
            setResult((prev) => ({
                ...prev,
                error: getAdminErrorMessage(requestError, 'Не удалось удалить категорию'),
            }));
        }
    }

    function renderCategory(category, level = 0) {
        return (
            <div key={category.id} className={styles.branch}>
                <div className={styles.row} style={{ paddingLeft: 12 + level * 28 }}>
                    <div className={styles.rowInfo}>
                        <span className={styles.name}>{category.name}</span>
                        <span className={styles.slug}>/{category.slug}</span>
                    </div>
                    <div className={styles.rowActions}>
                        {level === 0 && (
                            <button
                                type="button"
                                className={`${common.secondaryBtn} ${common.smallBtn}`}
                                onClick={() => openCreate(category.id)}
                            >
                                + Подкатегория
                            </button>
                        )}
                        <button
                            type="button"
                            className={`${common.secondaryBtn} ${common.smallBtn}`}
                            onClick={() => openEdit(category)}
                        >
                            Изменить
                        </button>
                        <button
                            type="button"
                            className={`${common.dangerBtn} ${common.smallBtn}`}
                            onClick={() => handleDelete(category)}
                        >
                            Удалить
                        </button>
                    </div>
                </div>
                {(category.children ?? []).map((child) => renderCategory(child, level + 1))}
            </div>
        );
    }

    return (
        <div>
            <div className={common.toolbar}>
                <span className={common.toolbarTitle}>Категории и подкатегории</span>
                <button type="button" className={common.primaryBtn} onClick={() => openCreate()}>
                    + Категория
                </button>
            </div>

            {error && (
                <p className={common.error} style={{ marginTop: 16 }}>
                    {error}
                </p>
            )}

            {isLoading ? (
                <p className={common.empty}>Загрузка…</p>
            ) : categories.length === 0 ? (
                <p className={common.empty}>Категорий пока нет</p>
            ) : (
                <div className={styles.tree}>{categories.map((category) => renderCategory(category))}</div>
            )}

            <Modal
                isOpen={Boolean(modal)}
                title={modal?.mode === 'edit' ? 'Редактировать категорию' : 'Новая категория'}
                onClose={closeModal}
            >
                <form className={common.form} onSubmit={handleSubmit} noValidate>
                    <label className={common.field}>
                        <span className={common.label}>Название *</span>
                        <input
                            className={common.input}
                            type="text"
                            value={form.name}
                            onChange={(event) => updateField('name', event.target.value)}
                            placeholder="Например, Затирки"
                            disabled={isSaving}
                            autoFocus
                        />
                    </label>
                    <label className={common.field}>
                        <span className={common.label}>Slug</span>
                        <input
                            className={common.input}
                            type="text"
                            value={form.slug}
                            onChange={(event) => updateField('slug', event.target.value)}
                            placeholder="Оставьте пустым — сгенерируется автоматически"
                            disabled={isSaving}
                        />
                    </label>
                    <label className={common.field}>
                        <span className={common.label}>Родительская категория</span>
                        <select
                            className={common.select}
                            value={form.parent_id}
                            onChange={(event) => updateField('parent_id', event.target.value)}
                            disabled={isSaving}
                        >
                            <option value="">— Корневая категория —</option>
                            {flatCategories
                                .filter((category) => category.id !== modal?.category?.id)
                                .map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {'\u00A0'.repeat(category.level * 3)}
                                        {category.name}
                                    </option>
                                ))}
                        </select>
                    </label>
                    {formError && <p className={common.error}>{formError}</p>}
                    <div className={common.actions}>
                        <button
                            type="button"
                            className={common.secondaryBtn}
                            onClick={closeModal}
                            disabled={isSaving}
                        >
                            Отмена
                        </button>
                        <button type="submit" className={common.primaryBtn} disabled={isSaving}>
                            {isSaving ? 'Сохраняем…' : 'Сохранить'}
                        </button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default CategoriesTab;
