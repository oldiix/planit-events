import {useState} from 'react'
import {formatDateTime} from '@/shared/utils/formatDate'
import type {MyEvent} from '../../types'
import './MyEventItem.scss'

type MyEventItemProps = {
    event: MyEvent
    isDeleting: boolean
    onEdit: (event: MyEvent) => void
    onDelete: (id: string) => void
}

export default function MyEventItem({event, isDeleting, onEdit, onDelete}: MyEventItemProps) {
    const [isConfirmingDelete, setIsConfirmingDelete] = useState(false)

    return (
        <li className="my-event-item">
            <p className="my-event-item__date">{formatDateTime(`${event.date}T${event.time}`)}</p>
            <h2 className="my-event-item__title">{event.title}</h2>
            <p className="my-event-item__place">{event.place}</p>
            {event.description && <p className="my-event-item__description">{event.description}</p>}

            <div className="my-event-item__actions">
                {isConfirmingDelete ? (
                    <>
                        <span className="my-event-item__confirm-text">Delete this event?</span>
                        <button
                            type="button"
                            className="my-event-item__button my-event-item__button--danger"
                            onClick={() => onDelete(event.id)}
                            disabled={isDeleting}
                        >
                            {isDeleting ? 'Deleting...' : 'Yes'}
                        </button>
                        <button
                            type="button"
                            className="my-event-item__button"
                            onClick={() => setIsConfirmingDelete(false)}
                            disabled={isDeleting}
                        >
                            No
                        </button>
                    </>
                ) : (
                    <>
                        <button type="button" className="my-event-item__button" onClick={() => onEdit(event)}>
                            Edit
                        </button>
                        <button
                            type="button"
                            className="my-event-item__button my-event-item__button--danger"
                            onClick={() => setIsConfirmingDelete(true)}
                        >
                            Delete
                        </button>
                    </>
                )}
            </div>
        </li>
    )
}
