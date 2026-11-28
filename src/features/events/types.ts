import type {Borough} from '@/shared/boroughs'

export type Event = {
    id: string
    title: string
    description: string
    startDate: string | null
    endDate: string
    location: string | null
    parkId: string | null
    parkName: string | null
    borough: Borough | null
    categories: string[]
    imageUrl: string | null
    registrationUrl: string | null
    registrationInfo: string | null
    instructor: string | null
    phone: string | null
    sourceUrl: string
}

export type EventSort = 'date' | 'title'

export type EventFilters = {
    search: string
    category: string
    borough: Borough | ''
    sort: EventSort
    page: number
}

export type EventPage = {
    events: Event[]
    total: number
    totalPages: number
}
