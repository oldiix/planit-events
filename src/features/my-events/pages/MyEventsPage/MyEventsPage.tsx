import {useState} from 'react'
import {getErrorMessage} from '@/shared/api/errors'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import {useCreateMyEvent, useDeleteMyEvent, useMyEventsQuery, useUpdateMyEvent} from '../../api/myEventQueries'
import MyEventForm from '../../components/MyEventForm/MyEventForm'
import MyEventItem from '../../components/MyEventItem/MyEventItem'
import type {MyEventFormData} from '../../schemas/myEventSchema'
import type {MyEvent} from '../../types'
import './MyEventsPage.scss'

const emptyForm: MyEventFormData = {
    title: '',
    date: '',
    time: '',
    place: '',
    description: '',
}

export default function MyEventsPage() {
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [editingEvent, setEditingEvent] = useState<MyEvent | null>(null)

    const {data: events, isPending, isError, error, refetch} = useMyEventsQuery()
    const createMutation = useCreateMyEvent()
    const updateMutation = useUpdateMyEvent()
    const deleteMutation = useDeleteMyEvent()

    function openCreateForm() {
        setEditingEvent(null)
        setIsFormOpen(true)
    }

    function openEditForm(event: MyEvent) {
        setEditingEvent(event)
        setIsFormOpen(true)
    }

    function closeForm() {
        setIsFormOpen(false)
        setEditingEvent(null)
    }

    function handleSubmit(data: MyEventFormData) {
        if (editingEvent) {
            updateMutation.mutate({id: editingEvent.id, data}, {onSuccess: closeForm})
        } else {
            createMutation.mutate(data, {onSuccess: closeForm})
        }
    }

    let content
    if (isPending) {
        content = <StatusMessage variant="loading" title="Loading your events..."/>
    } else if (isError) {
        content = (
            <StatusMessage
                variant="error"
                title="Failed to load your events."
                text={getErrorMessage(error)}
                actionLabel="Try again"
                onAction={() => refetch()}
            />
        )
    } else if (events.length === 0) {
        content = (
            <StatusMessage
                variant="empty"
                title="No events yet."
                text="Plan your own picnic, walk or meeting in the park."
                actionLabel="Create event"
                onAction={openCreateForm}
            />
        )
    } else {
        content = (
            <ul className="my-events-page__list">
                {events.map((event) => (
                    <MyEventItem
                        key={event.id}
                        event={event}
                        isDeleting={deleteMutation.isPending && deleteMutation.variables === event.id}
                        onEdit={openEditForm}
                        onDelete={(id) => deleteMutation.mutate(id)}
                    />
                ))}
            </ul>
        )
    }

    return (
        <section>
            <PageHeader
                title="My events"
                subtitle="Your own events and plans"
                actions={
                    <button type="button" className="my-events-page__add" onClick={openCreateForm}>
                        + New event
                    </button>
                }
            />

            {isFormOpen && (
                <MyEventForm
                    key={editingEvent?.id ?? 'new'}
                    heading={editingEvent ? 'Edit event' : 'New event'}
                    submitLabel={editingEvent ? 'Save changes' : 'Create event'}
                    defaultValues={editingEvent ?? emptyForm}
                    isPending={createMutation.isPending || updateMutation.isPending}
                    onSubmit={handleSubmit}
                    onCancel={closeForm}
                />
            )}

            {content}
        </section>
    )
}
