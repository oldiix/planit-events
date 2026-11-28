import {useParams} from 'react-router'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'

export default function VenueDetailsPage() {
    const {venueName} = useParams()

    return <PageHeader title={venueName ?? 'Venue'} subtitle="Events at this venue"/>
}