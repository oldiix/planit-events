import {getErrorMessage} from '@/shared/api/errors'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'
import Pagination from '@/shared/ui/Pagination/Pagination'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import {useEventsQuery} from '../../api/eventQueries'
import EventFilters from '../../components/EventFilters/EventFilters'
import EventList from '../../components/EventList/EventList'
import {useEventFilters} from '../../hooks/useEventFilters'
import './EventsPage.scss'

export default function EventsPage() {
    const {filters, updateFilters, resetFilters} = useEventFilters()
    const {data, isPending, isError, error, refetch, isPlaceholderData} = useEventsQuery(filters)

    let content
    if (isPending) {
        content = <StatusMessage variant="loading" title="Loading events..."/>
    } else if (isError) {
        content = (
            <StatusMessage
                variant="error"
                title="Failed to load events."
                text={getErrorMessage(error)}
                actionLabel="Try again"
                onAction={() => refetch()}
            />
        )
    } else if (data.events.length === 0) {
        content = (
            <StatusMessage
                variant="empty"
                title="No events found."
                text="Try another search or change the filters."
                actionLabel="Reset filters"
                onAction={resetFilters}
            />
        )
    } else {
        content = (
            <div className={isPlaceholderData ? 'events-page__results events-page__results--updating' : 'events-page__results'}>
                <p className="events-page__count">{data.total} events</p>
                <EventList events={data.events}/>
                <Pagination
                    page={filters.page}
                    totalPages={data.totalPages}
                    onPageChange={(page) => updateFilters({page})}
                />
            </div>
        )
    }

    return (
        <section>
            <PageHeader title="Events" subtitle="Discover what's on in New York City parks"/>
            <EventFilters filters={filters} onChange={updateFilters}/>
            {content}
        </section>
    )
}
