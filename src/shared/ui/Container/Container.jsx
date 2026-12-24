import styles from './Container.module.css'

const SIZE_CLASSES = {
    wide: styles.wide,
    page: styles.page,
}

const Container = (props) => {
    const {
        children,
        size = 'default',
    } = props

    return (
        <div className={`${styles.container} ${SIZE_CLASSES[size] ?? ''}`}>
            {children}
        </div>
    )
}

export default Container