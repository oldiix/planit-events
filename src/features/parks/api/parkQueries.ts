import {keepPreviousData, useQuery} from '@tanstack/react-query'
import type {ParkFilters} from '../types'
import {parkRepository} from './parkRepository'

export function useParksQuery(filters: ParkFilters) {
    return useQuery({
        queryKey: ['parks', filters],
        queryFn: ({signal}) => parkRepository.getParks(filters, signal),
        placeholderData: keepPreviousData,
    })
}

export function useParkQuery(id: string) {
    return useQuery({
        queryKey: ['park', id],
        queryFn: ({signal}) => parkRepository.getParkById(id, signal),
    })
}
