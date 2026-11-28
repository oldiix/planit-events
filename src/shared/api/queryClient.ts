import {QueryClient} from '@tanstack/react-query'
import {HttpError} from './httpClient'

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: 5 * 60 * 1000,
            retry: (failureCount, error) => {
                if (error instanceof HttpError && error.status === 404) {
                    return false
                }
                return failureCount < 1
            },
            refetchOnWindowFocus: false,
        },
    },
})
