import type { HTMLAttributes, ReactNode } from 'react'

type Props = HTMLAttributes<HTMLDivElement> & {
  children: ReactNode
  wide?: boolean
}

function Container({ children, wide = false, className = '', ...rest }: Props) {
  const cls = [wide ? 'container-wide' : 'container', className].filter(Boolean).join(' ')
  return <div className={cls} {...rest}>{children}</div>
}

export default Container
