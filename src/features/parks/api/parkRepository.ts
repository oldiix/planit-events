import {getJson, HttpError} from '@/shared/api/httpClient'
import {buildDatasetUrl, PARKS_DATASET, quote} from '@/shared/api/nycOpenData'
import type {CountRow} from '@/shared/api/nycOpenData'
import {toBorough} from '@/shared/boroughs'
import type {Park, ParkFilters, ParkPage} from '../types'
import type {ApiParkRecord} from './parkApiTypes'

export const PARKS_PAGE_SIZE = 12

const parkFields = 'gispropnum,signname,typecategory,borough,address,location,zipcode,acres,waterfront'

function toPark(record: ApiParkRecord): Park {
    return {
        id: record.gispropnum,
        name: record.signname,
        type: record.typecategory ?? null,
        borough: toBorough(record.borough ?? null),
        address: record.address ?? null,
        location: record.location ?? null,
        zipcode: record.zipcode ?? null,
        acres: record.acres ? Number(record.acres) : null,
        isWaterfront: record.waterfront === true,
        sourceUrl: `https://www.nycgovparks.org/parks/${record.gispropnum}`,
    }
}

function buildWhere(filters: ParkFilters): string | undefined {
    const conditions: string[] = []

    if (filters.search) {
        conditions.push(`upper(signname) like ${quote(`%${filters.search.toUpperCase()}%`)}`)
    }
    if (filters.borough) {
        conditions.push(`borough = ${quote(filters.borough)}`)
    }

    return conditions.length > 0 ? conditions.join(' AND ') : undefined
}

export const parkRepository = {
    async getParks(filters: ParkFilters, signal?: AbortSignal): Promise<ParkPage> {
        const where = buildWhere(filters)

        const listUrl = buildDatasetUrl(PARKS_DATASET, {
            $select: parkFields,
            $where: where,
            $order: 'signname ASC',
            $limit: PARKS_PAGE_SIZE,
            $offset: (filters.page - 1) * PARKS_PAGE_SIZE,
        })
        const countUrl = buildDatasetUrl(PARKS_DATASET, {
            $select: 'count(*)',
            $where: where,
        })

        const [records, countRows] = await Promise.all([
            getJson<ApiParkRecord[]>(listUrl, signal),
            getJson<CountRow[]>(countUrl, signal),
        ])
        const total = Number(countRows[0]?.count ?? 0)

        return {
            parks: records.map(toPark),
            total,
            totalPages: Math.max(1, Math.ceil(total / PARKS_PAGE_SIZE)),
        }
    },

    async getParkById(id: string, signal?: AbortSignal): Promise<Park> {
        const url = buildDatasetUrl(PARKS_DATASET, {
            $select: parkFields,
            $where: `gispropnum = ${quote(id)}`,
            $limit: 1,
        })
        const records = await getJson<ApiParkRecord[]>(url, signal)
        const record = records[0]

        if (!record) {
            throw new HttpError(404, 'Park not found')
        }

        return toPark(record)
    },
}
