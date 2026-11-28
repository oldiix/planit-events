import type {ReactNode} from 'react'
import {Link, useLocation, useParams} from 'react-router'
import FavoriteButton from '@/features/favorites/components/FavoriteButton/FavoriteButton'
import {getErrorMessage} from '@/shared/api/errors'
import {HttpError} from '@/shared/api/httpClient'
import {boroughNames} from '@/shared/boroughs'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import {formatDateTime, formatTime} from '@/shared/utils/formatDate'
import {useEventQuery} from '../../api/eventQueries'
import type {Event} from '../../types'
import './EventDetailsPage.scss'

type DetailsLocationState = {
    backTo?: string
} | null

type DetailsRowProps = {
    term: string
    children: ReactNode
}

function DetailsRow({term, children}: DetailsRowProps) {
    return (
        <div className="event-details-page__row">
            <dt className="event-details-page__term">{term}</dt>
            <dd className="event-details-page__value">{children}</dd>
        </div>
    )
}

type EventInfoProps = {
    event: Event
}

function EventInfo({event}: EventInfoProps) {
    return (
        <article className="event-details-page__card">
            {event.imageUrl && (
                <img className="event-details-page__image" src={event.imageUrl} alt=""/>
            )}

            <div className="event-details-page__content">
                <p className="event-details-page__date">
                    {formatDateTime(event.startDate)} – {formatTime(event.endDate)}
                </p>
                <h1 className="event-details-page__title">{event.title}</h1>

                {event.categories.length > 0 && (
                    <ul className="event-details-page__tags">
                        {event.categories.map((category) => (
                            <li key={category} className="event-details-page__tag">
                                {category}
                            </li>
                        ))}
                    </ul>
                )}

                {event.description && <p className="event-details-page__description">{event.description}</p>}

                <dl className="event-details-page__list">
                    {event.parkId && (
                        <DetailsRow term="Park">
                            <Link to={`/parks/${event.parkId}`} className="event-details-page__park-link">
                                {event.parkName ?? event.parkId}
                            </Link>
                        </DetailsRow>
                    )}
                    {event.location && <DetailsRow term="Location">{event.location}</DetailsRow>}
                    {event.borough && <DetailsRow term="Borough">{boroughNames[event.borough]}</DetailsRow>}
                    {event.instructor && <DetailsRow term="Instructor">{event.instructor}</DetailsRow>}
                    {event.phone && <DetailsRow term="Phone">{event.phone}</DetailsRow>}
                    {event.registrationInfo && (
                        <DetailsRow term="Registration">{event.registrationInfo}</DetailsRow>
                    )}
                </dl>

                <div className="event-details-page__actions">
                    <FavoriteButton event={event}/>
                    {event.registrationUrl && (
                        <a
                            href={event.registrationUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="event-details-page__register"
                        >
                            Register
                        </a>
                    )}
                    <a href={event.sourceUrl} target="_blank" rel="noreferrer" className="event-details-page__source">
                        View on NYC Parks
                    </a>
                </div>
            </div>
        </article>
    )
}

export default function EventDetailsPage() {
    const {eventId = ''} = useParams()
    const location = useLocation()
    const backTo = (location.state as DetailsLocationState)?.backTo ?? '/events'
    const {data: event, isPending, isError, error, refetch} = useEventQuery(eventId)

    let content
    if (isPending) {
        content = <StatusMessage variant="loading" title="Loading event..."/>
    } else if (isError && error instanceof HttpError && error.status === 404) {
        content = (
            <StatusMessage
                variant="empty"
                title="Event not found."
                text="It may have already ended or been removed from the calendar."
            />
        )
    } else if (isError) {
        content = (
            <StatusMessage
                variant="error"
                title="Failed to load the event."
                text={getErrorMessage(error)}
                actionLabel="Try again"
                onAction={() => refetch()}
            />
        )
    } else {
        content = <EventInfo event={event}/>
    }

    return (
        <section className="event-details-page">
            <Link to={backTo} className="event-details-page__back">
                ← Back to events
            </Link>
            {content}
        </section>
    )
}
