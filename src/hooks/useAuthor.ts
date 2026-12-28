import { useQuery } from '@tanstack/react-query'
import { userService } from '@/services'
import { queryKeys } from './queries'

export function useAuthor(userId: string) {
  return useQuery({
    queryKey: queryKeys.user(userId),
    queryFn: () => userService.getById(userId),
    enabled: Boolean(userId),
    staleTime: 5 * 60_000,
  })
}
