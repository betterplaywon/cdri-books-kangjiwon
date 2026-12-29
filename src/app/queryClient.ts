import { QueryClient } from '@tanstack/react-query'
import { HttpError } from '@/shared/api/http'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // 책 검색 결과는 자주 바뀌지 않으므로 5분 동안 재요청하지 않는다.
      staleTime: 5 * 60 * 1000,
      refetchOnWindowFocus: false,
      // 4xx(잘못된 키, 파라미터, 호출 제한)는 바로 실패 처리한다.
      retry: (failureCount, error) => {
        if (error instanceof HttpError && error.status < 500) return false
        return failureCount < 2
      },
    },
  },
})
