import { Button } from './Button'

interface PaginationProps {
  page: number
  totalPages: number
  disabled?: boolean
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, disabled = false, onChange }: PaginationProps) {
  if (totalPages <= 1) return null

  return (
    <nav
      aria-label="페이지 이동"
      className="mt-8 flex items-center justify-center gap-4 text-body2"
    >
      <Button
        variant="secondary"
        size="page"
        disabled={disabled || page <= 1}
        onClick={() => onChange(page - 1)}
      >
        이전
      </Button>
      <span aria-live="polite">
        {page} / {totalPages}
      </span>
      <Button
        variant="secondary"
        size="page"
        disabled={disabled || page >= totalPages}
        onClick={() => onChange(page + 1)}
      >
        다음
      </Button>
    </nav>
  )
}
