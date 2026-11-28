import {HttpError} from '@/shared/api/httpClient'
import type {MyEventFormData} from '../schemas/myEventSchema'
import type {MyEvent} from '../types'

const STORAGE_KEY = 'planit:my-events'
const NETWORK_DELAY = 400

function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
}

function readEvents(): MyEvent[] {
    try {
        const saved = localStorage.getItem(STORAGE_KEY)
        return saved ? (JSON.parse(saved) as MyEvent[]) : []
    } catch {
        return []
    }
}

function writeEvents(events: MyEvent[]) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events))
}

function byDateAndTime(a: MyEvent, b: MyEvent): number {
    return `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
}

export const myEventRepository = {
    async getAll(): Promise<MyEvent[]> {
        await delay(NETWORK_DELAY)
        return readEvents().sort(byDateAndTime)
    },

    async create(data: MyEventFormData): Promise<MyEvent> {
        await delay(NETWORK_DELAY)
        const event: MyEvent = {
            ...data,
            id: crypto.randomUUID(),
            createdAt: new Date().toISOString(),
        }
        writeEvents([...readEvents(), event])
        return event
    },

    async update(id: string, data: MyEventFormData): Promise<MyEvent> {
        await delay(NETWORK_DELAY)
        const events = readEvents()
        const current = events.find((event) => event.id === id)

        if (!current) {
            throw new HttpError(404, 'Event not found')
        }

        const updated = {...current, ...data}
        writeEvents(events.map((event) => (event.id === id ? updated : event)))
        return updated
    },

    async remove(id: string): Promise<void> {
        await delay(NETWORK_DELAY)
        writeEvents(readEvents().filter((event) => event.id !== id))
    },
}
