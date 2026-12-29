import type { AnchorHTMLAttributes, ButtonHTMLAttributes } from 'react'

const VARIANTS = {
  primary: 'bg-primary text-white',
  secondary: 'bg-light-gray text-ink-secondary',
  outline: 'border border-ink-subtle text-ink-subtle',
}

const SIZES = {
  lg: 'h-12 cursor-pointer text-caption',
  md: 'h-9 cursor-pointer text-body2',
  sm: 'cursor-pointer px-2.5 py-[5px] text-body2',
  page: 'px-4 py-2 text-body2 disabled:opacity-40',
}

interface StyleProps {
  variant: keyof typeof VARIANTS
  size: keyof typeof SIZES
}

function buttonClass({ variant, size }: StyleProps, className = '') {
  return `flex items-center justify-center rounded-lg ${VARIANTS[variant]} ${SIZES[size]} ${className}`
}

type ButtonProps = StyleProps & ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ variant, size, className, type = 'button', ...props }: ButtonProps) {
  return <button type={type} className={buttonClass({ variant, size }, className)} {...props} />
}

type ButtonLinkProps = StyleProps & AnchorHTMLAttributes<HTMLAnchorElement>

/** 버튼처럼 보이지만 다른 페이지로 이동하는 링크 */
export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <a className={buttonClass({ variant, size }, className)} {...props} />
}
