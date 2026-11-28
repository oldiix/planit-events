import type {ReactNode} from 'react'
import {Link, useParams} from 'react-router'
import {useParkEventsQuery} from '@/features/events/api/eventQueries'
import EventList from '@/features/events/components/EventList/EventList'
import {getErrorMessage} from '@/shared/api/errors'
import {HttpError} from '@/shared/api/httpClient'
import {boroughNames} from '@/shared/boroughs'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import {useParkQuery} from '../../api/parkQueries'
import type {Park} from '../../types'
import './ParkDetailsPage.scss'

type DetailsRowProps = {
    term: string
    children: ReactNode
}

function DetailsRow({term, children}: DetailsRowProps) {
    return (
        <div className="park-details-page__row">
            <dt className="park-details-page__term">{term}</dt>
            <dd className="park-details-page__value">{children}</dd>
        </div>
    )
}

type ParkInfoProps = {
    park: Park
}

function ParkInfo({park}: ParkInfoProps) {
    return (
        <article className="park-details-page__card">
            <p className="park-details-page__type">{park.type ?? 'Park'}</p>
            <h1 className="park-details-page__title">{park.name}</h1>

            <dl className="park-details-page__list">
                {park.borough && <DetailsRow term="Borough">{boroughNames[park.borough]}</DetailsRow>}
                {park.address && <DetailsRow term="Address">{park.address}</DetailsRow>}
                {park.location && <DetailsRow term="Location">{park.location}</DetailsRow>}
                {park.zipcode && <DetailsRow term="ZIP code">{park.zipcode}</DetailsRow>}
                {park.acres !== null && <DetailsRow term="Size">{park.acres.toFixed(1)} acres</DetailsRow>}
                <DetailsRow term="Waterfront">{park.isWaterfront ? 'Yes' : 'No'}</DetailsRow>
            </dl>

            <a href={park.sourceUrl} target="_blank" rel="noreferrer" className="park-details-page__source">
                View on NYC Parks
            </a>
        </article>
    )
}

type ParkEventsProps = {
    parkId: string
}

function ParkEvents({parkId}: ParkEventsProps) {
    const {data: events, isPending, isError, error, refetch} = useParkEventsQuery(parkId)

    if (isPending) {
        return <StatusMessage variant="loading" title="Loading events..."/>
    }
    if (isError) {
        return (
            <StatusMessage
                variant="error"
                title="Failed to load events."
                text={getErrorMessage(error)}
                actionLabel="Try again"
                onAction={() => refetch()}
            />
        )
    }
    if (events.length === 0) {
        return (
            <StatusMessage
                variant="empty"
                title="No upcoming events."
                text="There are no events in this park in the next two weeks."
            />
        )
    }
    return <EventList events={events}/>
}

export default function ParkDetailsPage() {
    const {parkId = ''} = useParams()
    const {data: park, isPending, isError, error, refetch} = useParkQuery(parkId)

    let content
    if (isPending) {
        content = <StatusMessage variant="loading" title="Loading park..."/>
    } else if (isError && error instanceof HttpError && error.status === 404) {
        content = <StatusMessage variant="empty" title="Park not found." text="Check the park id in the address."/>
    } else if (isError) {
        content = (
            <StatusMessage
                variant="error"
                title="Failed to load the park."
                text={getErrorMessage(error)}
                actionLabel="Try again"
                onAction={() => refetch()}
            />
        )
    } else {
        content = (
            <>
                <ParkInfo park={park}/>
                <h2 className="park-details-page__subtitle">Upcoming events</h2>
                <ParkEvents parkId={park.id}/>
            </>
        )
    }

    return (
        <section className="park-details-page">
            <Link to="/parks" className="park-details-page__back">
                ← All parks
            </Link>
            {content}
        </section>
    )
}
