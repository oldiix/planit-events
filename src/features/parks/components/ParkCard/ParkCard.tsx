import {Link} from 'react-router'
import {boroughNames} from '@/shared/boroughs'
import type {Park} from '../../types'
import './ParkCard.scss'

type ParkCardProps = {
    park: Park
}

export default function ParkCard({park}: ParkCardProps) {
    return (
        <li className="park-card">
            <Link to={`/parks/${park.id}`} className="park-card__link">
                <p className="park-card__type">{park.type ?? 'Park'}</p>
                <h2 className="park-card__name">{park.name}</h2>
                <p className="park-card__meta">
                    {park.borough ? boroughNames[park.borough] : 'New York City'}
                    {park.acres !== null && ` · ${park.acres.toFixed(1)} acres`}
                </p>
            </Link>
        </li>
    )
}
