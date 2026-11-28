import {getErrorMessage} from '@/shared/api/errors'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'
import Pagination from '@/shared/ui/Pagination/Pagination'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import {useParksQuery} from '../../api/parkQueries'
import ParkFilters from '../../components/ParkFilters/ParkFilters'
import ParkList from '../../components/ParkList/ParkList'
import {useParkFilters} from '../../hooks/useParkFilters'
import './ParksPage.scss'

export default function ParksPage() {
    const {filters, updateFilters, resetFilters} = useParkFilters()
    const {data, isPending, isError, error, refetch, isPlaceholderData} = useParksQuery(filters)

    let content
    if (isPending) {
        content = <StatusMessage variant="loading" title="Loading parks..."/>
    } else if (isError) {
        content = (
            <StatusMessage
                variant="error"
                title="Failed to load parks."
                text={getErrorMessage(error)}
                actionLabel="Try again"
                onAction={() => refetch()}
            />
        )
    } else if (data.parks.length === 0) {
        content = (
            <StatusMessage
                variant="empty"
                title="No parks found."
                text="Try another name or borough."
                actionLabel="Reset filters"
                onAction={resetFilters}
            />
        )
    } else {
        content = (
            <div className={isPlaceholderData ? 'parks-page__results parks-page__results--updating' : 'parks-page__results'}>
                <p className="parks-page__count">{data.total} parks</p>
                <ParkList parks={data.parks}/>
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
            <PageHeader title="Parks" subtitle="New York City parks, playgrounds and gardens"/>
            <ParkFilters filters={filters} onChange={updateFilters}/>
            {content}
        </section>
    )
}
