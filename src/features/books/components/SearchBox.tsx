import { useRef, useState, type SubmitEvent } from 'react'
import closeIcon from '@/assets/close.svg'
import searchIcon from '@/assets/search.svg'
import { useSearchHistory } from '../useSearchHistory'

interface SearchBoxProps {
  onSearch: (keyword: string) => void
}

export function SearchBox({ onSearch }: SearchBoxProps) {
  // 입력값을 여기에 두어, 타이핑할 때 결과 목록까지 다시 렌더링되지 않게 한다.
  const [value, setValue] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { history, add, remove } = useSearchHistory()

  const search = (keyword: string) => {
    const trimmed = keyword.trim()
    if (!trimmed) return

    setValue(trimmed)
    setIsOpen(false)
    add(trimmed)
    onSearch(trimmed)
  }

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    search(value)
  }

  return (
    // 기록 목록이 열려도 아래 콘텐츠가 밀리지 않도록 자리(높이)를 고정한다.
    <div
      className="relative h-[50px] w-120"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsOpen(false)
      }}
    >
      <div className="absolute inset-x-0 top-0 z-10 rounded-[25px] bg-light-gray">
        <form role="search" onSubmit={handleSubmit} className="flex h-[50px] items-center px-2.5">
          <img src={searchIcon} alt="" />
          <input
            ref={inputRef}
            value={value}
            onChange={(event) => {
              setValue(event.target.value)
              setIsOpen(true)
            }}
            onFocus={() => setIsOpen(true)}
            onClick={() => setIsOpen(true)}
            aria-label="검색어"
            placeholder="검색어를 입력하세요"
            autoComplete="off"
            className="ml-[11px] min-w-0 flex-1 text-caption outline-none placeholder:text-ink-subtle"
          />
        </form>
        {isOpen && history.length > 0 && (
          <ul
            aria-label="검색 기록"
            className="pb-6"
            // 클릭할 때 입력창의 포커스가 빠져 목록이 먼저 닫히는 것을 막는다.
            onMouseDown={(event) => event.preventDefault()}
          >
            {history.map((keyword) => (
              <li key={keyword} className="flex h-10 items-center gap-4 pr-[25px] pl-[51px]">
                <button
                  type="button"
                  className="min-w-0 flex-1 cursor-pointer truncate text-left text-caption text-ink-subtle"
                  onClick={() => search(keyword)}
                >
                  {keyword}
                </button>
                <button
                  type="button"

                  className="cursor-pointer"
                  aria-label={`${keyword} 검색 기록 삭제`}
                  onClick={() => {
                    remove(keyword)
                    inputRef.current?.focus()
                  }}
                >
                  <img src={closeIcon} alt="" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
