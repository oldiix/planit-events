import PageHeader from '@/shared/ui/PageHeader/PageHeader'
import {useEventsQuery} from '../api/eventQueries'
import type {EventFilters} from '../types'

const defaultFilters: EventFilters = {
    search: '',
    category: '',
    borough: '',
    sort: 'date',
    page: 1,
}

export default function EventsPage() {
    const {data, isPending, isError, error} = useEventsQuery(defaultFilters)

    return (
        <section>
            <PageHeader title="Events" subtitle="Discover what's on in New York City parks"/>

            {isPending && <p>Loading...</p>}
            {isError && <p>Error: {error.message}</p>}
            {data && (
                <>
                    <p>Found {data.total} events, {data.totalPages} pages</p>
                    <ul>
                        {data.events.map((event) => (
                            <li key={event.id}>
                                {event.title} — {event.parkName ?? event.location ?? 'No place'} — {event.categories.join(', ')}
                            </li>
                        ))}
                    </ul>
                </>
            )}
        </section>
    )
}
