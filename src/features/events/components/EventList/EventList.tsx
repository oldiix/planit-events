import type {Event} from '../../types'
import EventCard from '../EventCard/EventCard'
import './EventList.scss'

type EventListProps = {
    events: Event[]
}

export default function EventList({events}: EventListProps) {
    return (
        <ul className="event-list">
            {events.map((event) => (
                <EventCard key={event.id} event={event}/>
            ))}
        </ul>
    )
}
