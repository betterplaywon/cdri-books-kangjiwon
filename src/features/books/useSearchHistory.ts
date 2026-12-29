import { useEffect, useState } from 'react'

const STORAGE_KEY = 'certicos-books:search-history'
const MAX_HISTORY = 8

/** 최신 검색어를 맨 앞에 둔다. 중복은 위로 올리고, 한도를 넘으면 오래된 것부터 버린다. */
function addKeyword(history: string[], keyword: string) {
  return [keyword, ...history.filter((item) => item !== keyword)].slice(0, MAX_HISTORY)
}

function removeKeyword(history: string[], keyword: string) {
  return history.filter((item) => item !== keyword)
}

function loadHistory(): string[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(value)) return []
    return value.filter((item): item is string => typeof item === 'string').slice(0, MAX_HISTORY)
  } catch {
    // 저장소를 쓸 수 없거나 값이 깨진 경우 빈 기록으로 시작한다.
    return []
  }
}

function saveHistory(history: string[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
  } catch {
    // 저장에 실패해도 검색은 계속할 수 있어야 한다.
  }
}

export function useSearchHistory() {
  // localStorage에 저장하므로 브라우저를 다시 열어도 유지된다.
  const [history, setHistory] = useState(loadHistory)

  useEffect(() => saveHistory(history), [history])

  return {
    history,
    add: (keyword: string) => setHistory((prev) => addKeyword(prev, keyword)),
    remove: (keyword: string) => setHistory((prev) => removeKeyword(prev, keyword)),
  }
}
