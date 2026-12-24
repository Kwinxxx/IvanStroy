import { useCallback, useEffect, useState } from 'react';
import Modal from '@/shared/ui/Modal';
import { getImageUrl } from '@/entities/product';
import {
    createProduct,
    deleteProductImage,
    fetchCategories,
    fetchManufacturers,
    fetchProduct,
    flattenCategories,
    buildCategoryTree,
    getAdminErrorMessage,
    setMainProductImage,
    updateProduct,
    uploadProductImage,
} from '@/features/admin';
import common from './adminCommon.module.css';
import styles from './ProductForm.module.css';

const EMPTY_VARIANT = {
    sku: '',
    price: '',
    stock: '0',
    color: '',
    volume: '',
    weight: '',
    is_active: true,
};

const EMPTY_FORM = {
    name: '',
    slug: '',
    description: '',
    category_id: '',
    manufacturer_id: '',
    is_active: true,
};

const variantToState = (variant) => ({
    id: variant.id,
    sku: variant.sku ?? '',
    price: variant.price ?? '',
    stock: String(variant.stock ?? 0),
    color: variant.attributes?.color ?? '',
    volume: variant.attributes?.volume ?? '',
    weight: variant.attributes?.weight ?? '',
    is_active: variant.is_active ?? true,
});

const stateToVariant = (variant) => {
    const attributes = {};

    ['color', 'volume', 'weight'].forEach((key) => {
        const value = variant[key]?.trim();

        if (value) attributes[key] = value;
    });

    return {
        ...(variant.id ? { id: variant.id } : {}),
        sku: variant.sku.trim(),
        price: Number(String(variant.price).replace(',', '.')),
        stock: Number(variant.stock) || 0,
        attributes,
        is_active: Boolean(variant.is_active),
    };
};

const ProductForm = ({ productId, onClose, onSaved }) => {
    const isEdit = Boolean(productId);

    const [form, setForm] = useState(EMPTY_FORM);
    const [variants, setVariants] = useState([{ ...EMPTY_VARIANT }]);
    const [images, setImages] = useState([]);
    const [newFiles, setNewFiles] = useState([]);
    const [categories, setCategories] = useState([]);
    const [manufacturers, setManufacturers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [error, setError] = useState(null);
    const [fieldErrors, setFieldErrors] = useState({});

    const loadDictionaries = useCallback(async () => {
        try {
            const [categoriesData, manufacturersData] = await Promise.all([
                fetchCategories(),
                fetchManufacturers(),
            ]);

            setCategories(flattenCategories(buildCategoryTree(categoriesData)));
            setManufacturers(Array.isArray(manufacturersData) ? manufacturersData : []);
        } catch (requestError) {
            setError(getAdminErrorMessage(requestError, 'Не удалось загрузить справочники'));
        }
    }, []);

    useEffect(() => {
        let isCancelled = false;

        async function init() {
            setIsLoading(true);
            setError(null);

            await loadDictionaries();

            if (isEdit) {
                try {
                    const product = await fetchProduct(productId);

                    if (isCancelled) return;

                    const productData = product?.data ?? product;

                    setForm({
                        name: productData.name ?? '',
                        slug: productData.slug ?? '',
                        description: productData.description ?? '',
                        category_id: productData.category_id ? String(productData.category_id) : '',
                        manufacturer_id: productData.manufacturer_id
                            ? String(productData.manufacturer_id)
                            : '',
                        is_active: Boolean(productData.is_active),
                    });
                    setImages(productData.images ?? []);
                    setVariants(
                        (productData.variants ?? []).length > 0
                            ? productData.variants.map(variantToState)
                            : [{ ...EMPTY_VARIANT }]
                    );
                } catch (requestError) {
                    if (!isCancelled) {
                        setError(getAdminErrorMessage(requestError, 'Не удалось загрузить товар'));
                    }
                }
            }

            if (!isCancelled) setIsLoading(false);
        }

        init();

        return () => {
            isCancelled = true;
        };
    }, [isEdit, productId, loadDictionaries]);

    function updateForm(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
        setFieldErrors((prev) => {
            if (!prev[field]) return prev;

            const next = { ...prev };
            delete next[field];

            return next;
        });
    }

    function updateVariant(index, field, value) {
        setVariants((prev) =>
            prev.map((variant, variantIndex) =>
                variantIndex === index ? { ...variant, [field]: value } : variant
            )
        );
    }

    function addVariant() {
        setVariants((prev) => [...prev, { ...EMPTY_VARIANT }]);
    }

    function removeVariant(index) {
        setVariants((prev) => prev.filter((_, variantIndex) => variantIndex !== index));
    }

    function handleFilesChange(event) {
        const files = Array.from(event.target.files ?? []);

        setNewFiles((prev) => [...prev, ...files]);
        event.target.value = '';
    }

    function removeNewFile(index) {
        setNewFiles((prev) => prev.filter((_, fileIndex) => fileIndex !== index));
    }

    async function handleRemoveImage(image) {
        if (!window.confirm('Удалить изображение?')) return;

        try {
            await deleteProductImage(image.id);
            setImages((prev) => prev.filter((item) => item.id !== image.id));
        } catch (requestError) {
            setError(getAdminErrorMessage(requestError, 'Не удалось удалить изображение'));
        }
    }

    async function handleSetMain(image) {
        try {
            await setMainProductImage(image.id);
            setImages((prev) =>
                prev.map((item) => ({ ...item, is_main: item.id === image.id }))
            );
        } catch (requestError) {
            setError(getAdminErrorMessage(requestError, 'Не удалось изменить главное фото'));
        }
    }

    function validate() {
        const errors = {};

        if (!form.name.trim()) errors.name = 'Укажите название товара';
        if (!form.category_id) errors.category_id = 'Выберите категорию';
        if (variants.length === 0) errors.variants = 'Добавьте хотя бы один вариант';
        if (variants.some((variant) => !variant.sku.trim())) {
            errors.variants = 'У каждого варианта должен быть SKU';
        }
        if (
            variants.some(
                (variant) => variant.price === '' || Number.isNaN(Number(String(variant.price).replace(',', '.')))
            )
        ) {
            errors.variants = 'У каждого варианта должна быть корректная цена';
        }

        return errors;
    }

    async function handleSubmit(event) {
        event.preventDefault();

        const errors = validate();

        setFieldErrors(errors);

        if (Object.keys(errors).length > 0) return;

        setIsSaving(true);
        setError(null);

        const payload = {
            name: form.name.trim(),
            slug: form.slug.trim() || undefined,
            description: form.description.trim() || null,
            category_id: Number(form.category_id),
            manufacturer_id: form.manufacturer_id ? Number(form.manufacturer_id) : null,
            is_active: Boolean(form.is_active),
            variants: variants.map(stateToVariant),
        };

        try {
            const saved = isEdit
                ? await updateProduct(productId, payload)
                : await createProduct(payload);

            const savedProduct = saved?.data ?? saved;
            const savedId = savedProduct?.id ?? productId;

            if (savedId && newFiles.length > 0) {
                for (let index = 0; index < newFiles.length; index += 1) {
                    const isMain = images.length === 0 && index === 0;

                    await uploadProductImage(savedId, newFiles[index], isMain);
                }
            }

            await onSaved?.();
            onClose?.();
        } catch (requestError) {
            setError(getAdminErrorMessage(requestError, 'Не удалось сохранить товар'));
        } finally {
            setIsSaving(false);
        }
    }

    const isBusy = isLoading || isSaving;

    return (
        <Modal
            isOpen
            title={isEdit ? 'Редактировать товар' : 'Новый товар'}
            onClose={isSaving ? () => {} : onClose}
        >
            {isLoading ? (
                <p className={common.empty}>Загрузка…</p>
            ) : (
                <form className={common.form} onSubmit={handleSubmit} noValidate>
                    <label className={common.field}>
                        <span className={common.label}>Название *</span>
                        <input
                            className={common.input}
                            type="text"
                            value={form.name}
                            onChange={(event) => updateForm('name', event.target.value)}
                            placeholder="Например, Ceresit CE 40 Aquastatic"
                            disabled={isBusy}
                            autoFocus
                        />
                        {fieldErrors.name && <span className={common.fieldError}>{fieldErrors.name}</span>}
                    </label>

                    <label className={common.field}>
                        <span className={common.label}>Slug</span>
                        <input
                            className={common.input}
                            type="text"
                            value={form.slug}
                            onChange={(event) => updateForm('slug', event.target.value)}
                            placeholder="Оставьте пустым — сгенерируется автоматически"
                            disabled={isBusy}
                        />
                    </label>

                    <div className={common.grid2}>
                        <label className={common.field}>
                            <span className={common.label}>Категория *</span>
                            <select
                                className={common.select}
                                value={form.category_id}
                                onChange={(event) => updateForm('category_id', event.target.value)}
                                disabled={isBusy}
                            >
                                <option value="">— Выберите —</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {'\u00A0'.repeat(category.level * 3)}
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            {fieldErrors.category_id && (
                                <span className={common.fieldError}>{fieldErrors.category_id}</span>
                            )}
                        </label>

                        <label className={common.field}>
                            <span className={common.label}>Производитель</span>
                            <select
                                className={common.select}
                                value={form.manufacturer_id}
                                onChange={(event) => updateForm('manufacturer_id', event.target.value)}
                                disabled={isBusy}
                            >
                                <option value="">— Не выбран —</option>
                                {manufacturers.map((manufacturer) => (
                                    <option key={manufacturer.id} value={manufacturer.id}>
                                        {manufacturer.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                    <label className={common.field}>
                        <span className={common.label}>Описание</span>
                        <textarea
                            className={`${common.input} ${common.textarea}`}
                            value={form.description}
                            onChange={(event) => updateForm('description', event.target.value)}
                            placeholder="Описание товара"
                            rows={4}
                            disabled={isBusy}
                        />
                    </label>

                    <label className={common.checkbox}>
                        <input
                            type="checkbox"
                            checked={form.is_active}
                            onChange={(event) => updateForm('is_active', event.target.checked)}
                            disabled={isBusy}
                        />
                        <span>Товар активен (показывается в каталоге)</span>
                    </label>

                    <div className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <span className={common.label}>Варианты *</span>
                            <button
                                type="button"
                                className={`${common.secondaryBtn} ${common.smallBtn}`}
                                onClick={addVariant}
                                disabled={isBusy}
                            >
                                + Вариант
                            </button>
                        </div>
                        {variants.map((variant, index) => (
                            <div className={styles.variantCard} key={variant.id ?? `new-${index}`}>
                                <div className={styles.variantGrid}>
                                    <label className={common.field}>
                                        <span className={common.label}>SKU *</span>
                                        <input
                                            className={common.input}
                                            type="text"
                                            value={variant.sku}
                                            onChange={(event) => updateVariant(index, 'sku', event.target.value)}
                                            placeholder="CE40-WHITE"
                                            disabled={isBusy}
                                        />
                                    </label>
                                    <label className={common.field}>
                                        <span className={common.label}>Цена, руб. *</span>
                                        <input
                                            className={common.input}
                                            type="number"
                                            min="0"
                                            step="0.01"
                                            value={variant.price}
                                            onChange={(event) => updateVariant(index, 'price', event.target.value)}
                                            placeholder="660"
                                            disabled={isBusy}
                                        />
                                    </label>
                                    <label className={common.field}>
                                        <span className={common.label}>Остаток</span>
                                        <input
                                            className={common.input}
                                            type="number"
                                            min="0"
                                            step="1"
                                            value={variant.stock}
                                            onChange={(event) => updateVariant(index, 'stock', event.target.value)}
                                            disabled={isBusy}
                                        />
                                    </label>
                                    <label className={common.field}>
                                        <span className={common.label}>Цвет</span>
                                        <input
                                            className={common.input}
                                            type="text"
                                            value={variant.color}
                                            onChange={(event) => updateVariant(index, 'color', event.target.value)}
                                            placeholder="Белый"
                                            disabled={isBusy}
                                        />
                                    </label>
                                    <label className={common.field}>
                                        <span className={common.label}>Объём</span>
                                        <input
                                            className={common.input}
                                            type="text"
                                            value={variant.volume}
                                            onChange={(event) => updateVariant(index, 'volume', event.target.value)}
                                            placeholder="5 кг"
                                            disabled={isBusy}
                                        />
                                    </label>
                                    <label className={common.field}>
                                        <span className={common.label}>Вес</span>
                                        <input
                                            className={common.input}
                                            type="text"
                                            value={variant.weight}
                                            onChange={(event) => updateVariant(index, 'weight', event.target.value)}
                                            placeholder="5 кг"
                                            disabled={isBusy}
                                        />
                                    </label>
                                </div>
                                <div className={styles.variantFooter}>
                                    <label className={common.checkbox}>
                                        <input
                                            type="checkbox"
                                            checked={variant.is_active}
                                            onChange={(event) =>
                                                updateVariant(index, 'is_active', event.target.checked)
                                            }
                                            disabled={isBusy}
                                        />
                                        <span>Активен</span>
                                    </label>
                                    {variants.length > 1 && (
                                        <button
                                            type="button"
                                            className={`${common.dangerBtn} ${common.smallBtn}`}
                                            onClick={() => removeVariant(index)}
                                            disabled={isBusy}
                                        >
                                            Удалить вариант
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                        {fieldErrors.variants && (
                            <span className={common.fieldError}>{fieldErrors.variants}</span>
                        )}
                    </div>

                    <div className={styles.section}>
                        <div className={styles.sectionHeader}>
                            <span className={common.label}>Фотографии</span>
                            <label className={`${common.secondaryBtn} ${common.smallBtn}`}>
                                + Добавить фото
                                <input
                                    className={styles.fileInput}
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={handleFilesChange}
                                    disabled={isBusy}
                                />
                            </label>
                        </div>

                        {images.length === 0 && newFiles.length === 0 && (
                            <p className={styles.imagesEmpty}>Фотографий пока нет</p>
                        )}

                        {(images.length > 0 || newFiles.length > 0) && (
                            <div className={styles.imagesGrid}>
                                {images.map((image) => (
                                    <div className={styles.imageItem} key={image.id}>
                                        <img src={getImageUrl(image.path)} alt="" />
                                        {image.is_main && (
                                            <span className={styles.mainBadge}>Главное</span>
                                        )}
                                        <div className={styles.imageActions}>
                                            {!image.is_main && (
                                                <button
                                                    type="button"
                                                    className={`${common.secondaryBtn} ${common.smallBtn}`}
                                                    onClick={() => handleSetMain(image)}
                                                    disabled={isBusy}
                                                >
                                                    Главное
                                                </button>
                                            )}
                                            <button
                                                type="button"
                                                className={`${common.dangerBtn} ${common.smallBtn}`}
                                                onClick={() => handleRemoveImage(image)}
                                                disabled={isBusy}
                                            >
                                                Удалить
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {newFiles.map((file, index) => (
                                    <div className={styles.imageItem} key={`${file.name}-${index}`}>
                                        <img src={URL.createObjectURL(file)} alt="" />
                                        <span className={styles.newBadge}>Новое</span>
                                        <div className={styles.imageActions}>
                                            <button
                                                type="button"
                                                className={`${common.dangerBtn} ${common.smallBtn}`}
                                                onClick={() => removeNewFile(index)}
                                                disabled={isBusy}
                                            >
                                                Убрать
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {error && <p className={common.error}>{error}</p>}

                    <div className={common.actions}>
                        <button
                            type="button"
                            className={common.secondaryBtn}
                            onClick={onClose}
                            disabled={isSaving}
                        >
                            Отмена
                        </button>
                        <button type="submit" className={common.primaryBtn} disabled={isBusy}>
                            {isSaving ? 'Сохраняем…' : 'Сохранить'}
                        </button>
                    </div>
                </form>
            )}
        </Modal>
    );
};

export default ProductForm;
