import {toBorough} from '@/shared/boroughs'
import {getJson, HttpError} from '@/shared/api/httpClient'
import {buildDatasetUrl, EVENTS_DATASET, quote} from '@/shared/api/nycOpenData'
import type {CountRow} from '@/shared/api/nycOpenData'
import type {Event, EventFilters, EventPage, EventSort} from '../types'
import type {ApiEventRecord} from './eventApiTypes'

export const EVENTS_PAGE_SIZE = 12

const orderBy: Record<EventSort, string> = {
    date: 'starttime ASC, title ASC',
    title: 'title ASC, starttime ASC',
}

function toCategories(value: string | undefined): string[] {
    if (!value) {
        return []
    }
    return value.split('|').map((category) => category.trim()).filter(Boolean)
}

function toHttps(url: string | undefined): string | null {
    return url ? url.replace(/^http:\/\//, 'https://') : null
}

function toEvent(record: ApiEventRecord): Event {
    const parkId = record.parkids ?? null

    return {
        id: record.guid,
        title: record.title,
        description: record.description ?? '',
        startDate: record.starttime ?? null,
        endDate: record.endtime,
        location: record.location ?? null,
        parkId,
        parkName: record.parknames ?? null,
        borough: toBorough(parkId),
        categories: toCategories(record.categories),
        imageUrl: toHttps(record.image?.url),
        registrationUrl: record.registration_url?.url ?? null,
        registrationInfo: record.registration_description ?? null,
        instructor: record.instructor ?? null,
        phone: record.contact_phone ?? null,
        sourceUrl: record.link.url,
    }
}

function buildWhere(filters: EventFilters): string | undefined {
    const conditions: string[] = []

    if (filters.category) {
        conditions.push(`categories like ${quote(`%${filters.category}%`)}`)
    }
    if (filters.borough) {
        conditions.push(`upper(parkids) like ${quote(`${filters.borough}%`)}`)
    }

    return conditions.length > 0 ? conditions.join(' AND ') : undefined
}

export const eventRepository = {
    async getEvents(filters: EventFilters, signal?: AbortSignal): Promise<EventPage> {
        const search = filters.search || undefined
        const where = buildWhere(filters)

        const listUrl = buildDatasetUrl(EVENTS_DATASET, {
            $q: search,
            $where: where,
            $order: orderBy[filters.sort],
            $limit: EVENTS_PAGE_SIZE,
            $offset: (filters.page - 1) * EVENTS_PAGE_SIZE,
        })
        const countUrl = buildDatasetUrl(EVENTS_DATASET, {
            $select: 'count(*)',
            $q: search,
            $where: where,
        })

        const [records, countRows] = await Promise.all([
            getJson<ApiEventRecord[]>(listUrl, signal),
            getJson<CountRow[]>(countUrl, signal),
        ])
        const total = Number(countRows[0]?.count ?? 0)

        return {
            events: records.map(toEvent),
            total,
            totalPages: Math.max(1, Math.ceil(total / EVENTS_PAGE_SIZE)),
        }
    },

    async getEventsByPark(parkId: string, signal?: AbortSignal): Promise<Event[]> {
        const url = buildDatasetUrl(EVENTS_DATASET, {
            $where: `upper(parkids) = ${quote(parkId.toUpperCase())}`,
            $order: orderBy.date,
            $limit: 100,
        })
        const records = await getJson<ApiEventRecord[]>(url, signal)

        return records.map(toEvent)
    },

    async getEventById(id: string, signal?: AbortSignal): Promise<Event> {
        if (!/^\d+$/.test(id)) {
            throw new HttpError(404, 'Event not found')
        }

        const url = buildDatasetUrl(EVENTS_DATASET, {$where: `guid = ${quote(id)}`, $limit: 1})
        const records = await getJson<ApiEventRecord[]>(url, signal)
        const record = records[0]

        if (!record) {
            throw new HttpError(404, 'Event not found')
        }

        return toEvent(record)
    },
}
