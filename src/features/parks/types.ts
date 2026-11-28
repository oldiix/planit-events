import type {Borough} from '@/shared/boroughs'

export type Park = {
    id: string
    name: string
    type: string | null
    borough: Borough | null
    address: string | null
    location: string | null
    zipcode: string | null
    acres: number | null
    isWaterfront: boolean
    sourceUrl: string
}

export type ParkFilters = {
    search: string
    borough: Borough | ''
    page: number
}

export type ParkPage = {
    parks: Park[]
    total: number
    totalPages: number
}
