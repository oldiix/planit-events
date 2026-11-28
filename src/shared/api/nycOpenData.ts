const BASE_URL = 'https://data.cityofnewyork.us/resource'

export const EVENTS_DATASET = 'w3wp-dpdi'
export const PARKS_DATASET = 'enfh-gkve'

export type CountRow = {
    count: string
}

type QueryParams = Record<string, string | number | undefined>

export function buildDatasetUrl(dataset: string, params: QueryParams): string {
    const searchParams = new URLSearchParams()

    for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== '') {
            searchParams.set(key, String(value))
        }
    }

    return `${BASE_URL}/${dataset}.json?${searchParams}`
}

export function quote(value: string): string {
    return `'${value.replaceAll("'", "''")}'`
}
