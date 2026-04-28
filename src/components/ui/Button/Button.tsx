import type { ButtonHTMLAttributes, AnchorHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import styles from './Button.module.scss'

type Variant = 'primary' | 'ghost' | 'highlight' | 'glass'
type Size = 'sm' | 'md' | 'lg'

type BaseProps = {
  variant?: Variant
  size?: Size
  children: ReactNode
  className?: string
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined; to?: undefined }
type LinkProps = BaseProps & { to: string; href?: undefined } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>
type AnchorProps = BaseProps & { href: string; to?: undefined } & AnchorHTMLAttributes<HTMLAnchorElement>

type Props = ButtonProps | LinkProps | AnchorProps

function Button({ variant = 'primary', size = 'md', children, className = '', ...rest }: Props) {
  const cls = [styles.btn, styles[variant], styles[size], className].filter(Boolean).join(' ')

  if ('to' in rest && rest.to) {
    const { to, ...linkRest } = rest as LinkProps
    return <Link to={to} className={cls} {...(linkRest as object)}>{children}</Link>
  }

  if ('href' in rest && rest.href) {
    return <a className={cls} {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>{children}</a>
  }

  return <button className={cls} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>{children}</button>
}

export default Button
