import {useSearchParams} from 'react-router'
import {boroughNames} from '@/shared/boroughs'
import type {Borough} from '@/shared/boroughs'
import type {EventFilters, EventSort} from '../types'

const defaultFilters: EventFilters = {
    search: '',
    category: '',
    borough: '',
    sort: 'date',
    page: 1,
}

const sortValues: EventSort[] = ['date', 'title']

function parseBorough(value: string | null): Borough | '' {
    return value && value in boroughNames ? (value as Borough) : ''
}

function parseSort(value: string | null): EventSort {
    return sortValues.find((sort) => sort === value) ?? defaultFilters.sort
}

function parsePage(value: string | null): number {
    const page = Number(value)
    return Number.isInteger(page) && page > 0 ? page : defaultFilters.page
}

function toSearchParams(filters: EventFilters): URLSearchParams {
    const params = new URLSearchParams()

    if (filters.search) {
        params.set('search', filters.search)
    }
    if (filters.category) {
        params.set('category', filters.category)
    }
    if (filters.borough) {
        params.set('borough', filters.borough)
    }
    if (filters.sort !== defaultFilters.sort) {
        params.set('sort', filters.sort)
    }
    if (filters.page !== defaultFilters.page) {
        params.set('page', String(filters.page))
    }

    return params
}

export function useEventFilters() {
    const [searchParams, setSearchParams] = useSearchParams()

    const filters: EventFilters = {
        search: searchParams.get('search') ?? '',
        category: searchParams.get('category') ?? '',
        borough: parseBorough(searchParams.get('borough')),
        sort: parseSort(searchParams.get('sort')),
        page: parsePage(searchParams.get('page')),
    }

    function updateFilters(changes: Partial<EventFilters>) {
        setSearchParams(toSearchParams({...filters, page: 1, ...changes}))
    }

    function resetFilters() {
        setSearchParams(toSearchParams(defaultFilters))
    }

    return {filters, updateFilters, resetFilters}
}
