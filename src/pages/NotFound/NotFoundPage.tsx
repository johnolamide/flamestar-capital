import Button from '../../components/ui/Button/Button'
import styles from './NotFoundPage.module.scss'

export default function NotFoundPage() {
  return (
    <div className={styles.page}>
      <div className={styles.content}>
        <div className={styles.visual} aria-hidden="true">
          <span className={styles.code}>404</span>
        </div>
        <div className={styles.text}>
          <h1 className={styles.headline}>Page Not Found</h1>
          <p className={styles.body}>
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
          <Button to="/" variant="primary" size="md">
            Return Home
          </Button>
        </div>
      </div>
    </div>
  )
}
