import {keepPreviousData, useQuery} from '@tanstack/react-query'
import type {EventFilters} from '../types'
import {eventRepository} from './eventRepository'

export function useEventsQuery(filters: EventFilters) {
    return useQuery({
        queryKey: ['events', filters],
        queryFn: ({signal}) => eventRepository.getEvents(filters, signal),
        placeholderData: keepPreviousData,
    })
}

export function useEventQuery(id: string) {
    return useQuery({
        queryKey: ['event', id],
        queryFn: ({signal}) => eventRepository.getEventById(id, signal),
    })
}

export function useParkEventsQuery(parkId: string) {
    return useQuery({
        queryKey: ['park-events', parkId],
        queryFn: ({signal}) => eventRepository.getEventsByPark(parkId, signal),
    })
}
