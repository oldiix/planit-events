import {useParams} from 'react-router'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'

export default function ParkDetailsPage() {
    const {parkId} = useParams()

    return <PageHeader title="Park details" subtitle={`Park id: ${parkId}`}/>
}
