import { useId, type InputHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import styles from './Input.module.scss'

type BaseProps = {
  label?: string
  error?: string
  className?: string
}

type InputProps = BaseProps & InputHTMLAttributes<HTMLInputElement> & { multiline?: false }
type TextareaProps = BaseProps & TextareaHTMLAttributes<HTMLTextAreaElement> & { multiline: true }

type Props = InputProps | TextareaProps

function Input({ label, error, className = '', multiline, ...rest }: Props) {
  const uid = useId()
  const inputId = `input-${uid}`
  const errorId = `error-${uid}`

  const inputCls = [
    multiline ? styles.textarea : styles.input,
    error ? styles.error : '',
    className,
  ].filter(Boolean).join(' ')

  const sharedProps = {
    id: inputId,
    'aria-invalid': error ? ('true' as const) : undefined,
    'aria-describedby': error ? errorId : undefined,
  }

  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      {multiline ? (
        <textarea
          className={inputCls}
          {...sharedProps}
          {...(rest as TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          className={inputCls}
          {...sharedProps}
          {...(rest as InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {error && (
        <span id={errorId} className={styles.errorMsg} role="alert" aria-live="polite">
          {error}
        </span>
      )}
    </div>
  )
}

export default Input
