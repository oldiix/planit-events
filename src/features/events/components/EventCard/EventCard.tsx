import {Link, useLocation} from 'react-router'
import {boroughNames} from '@/shared/boroughs'
import {formatDateTime} from '@/shared/utils/formatDate'
import type {Event} from '../../types'
import './EventCard.scss'

type EventCardProps = {
    event: Event
}

export default function EventCard({event}: EventCardProps) {
    const location = useLocation()
    const place = event.parkName ?? event.location ?? 'New York City'

    return (
        <li className="event-card">
            <Link
                to={`/events/${event.id}`}
                state={{backTo: `${location.pathname}${location.search}`}}
                className="event-card__link"
            >
                <p className="event-card__date">{formatDateTime(event.startDate)}</p>
                <h2 className="event-card__title">{event.title}</h2>
                <p className="event-card__place">
                    {place}
                    {event.borough && ` · ${boroughNames[event.borough]}`}
                </p>
                {event.categories.length > 0 && (
                    <ul className="event-card__tags">
                        {event.categories.slice(0, 2).map((category) => (
                            <li key={category} className="event-card__tag">
                                {category}
                            </li>
                        ))}
                    </ul>
                )}
            </Link>
        </li>
    )
}
