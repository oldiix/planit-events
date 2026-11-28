import type {Park} from '../../types'
import ParkCard from '../ParkCard/ParkCard'
import './ParkList.scss'

type ParkListProps = {
    parks: Park[]
}

export default function ParkList({parks}: ParkListProps) {
    return (
        <ul className="park-list">
            {parks.map((park) => (
                <ParkCard key={park.id} park={park}/>
            ))}
        </ul>
    )
}
