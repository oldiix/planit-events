import {useSearchParams} from 'react-router'
import {boroughNames} from '@/shared/boroughs'
import type {Borough} from '@/shared/boroughs'
import type {ParkFilters} from '../types'

const defaultFilters: ParkFilters = {
    search: '',
    borough: '',
    page: 1,
}

function parseBorough(value: string | null): Borough | '' {
    return value && value in boroughNames ? (value as Borough) : ''
}

function parsePage(value: string | null): number {
    const page = Number(value)
    return Number.isInteger(page) && page > 0 ? page : defaultFilters.page
}

function toSearchParams(filters: ParkFilters): URLSearchParams {
    const params = new URLSearchParams()

    if (filters.search) {
        params.set('search', filters.search)
    }
    if (filters.borough) {
        params.set('borough', filters.borough)
    }
    if (filters.page !== defaultFilters.page) {
        params.set('page', String(filters.page))
    }

    return params
}

export function useParkFilters() {
    const [searchParams, setSearchParams] = useSearchParams()

    const filters: ParkFilters = {
        search: searchParams.get('search') ?? '',
        borough: parseBorough(searchParams.get('borough')),
        page: parsePage(searchParams.get('page')),
    }

    function updateFilters(changes: Partial<ParkFilters>) {
        setSearchParams(toSearchParams({...filters, page: 1, ...changes}))
    }

    function resetFilters() {
        setSearchParams(toSearchParams(defaultFilters))
    }

    return {filters, updateFilters, resetFilters}
}
