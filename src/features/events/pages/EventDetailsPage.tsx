import {useParams} from 'react-router'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'

export default function EventDetailsPage() {
    const {eventId} = useParams()

    return <PageHeader title="Event details" subtitle={`Event id: ${eventId}`}/>
}