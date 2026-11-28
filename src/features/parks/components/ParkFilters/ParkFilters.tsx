import type {SubmitEvent} from 'react'
import {boroughNames} from '@/shared/boroughs'
import type {Borough} from '@/shared/boroughs'
import type {ParkFilters as Filters} from '../../types'
import './ParkFilters.scss'

type ParkFiltersProps = {
    filters: Filters
    onChange: (changes: Partial<Filters>) => void
}

const boroughs = Object.keys(boroughNames) as Borough[]

export default function ParkFilters({filters, onChange}: ParkFiltersProps) {
    function handleSearch(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        onChange({search: String(formData.get('search')).trim()})
    }

    return (
        <div className="park-filters">
            <form className="park-filters__search" role="search" onSubmit={handleSearch}>
                <input
                    key={filters.search}
                    type="search"
                    name="search"
                    className="park-filters__input"
                    placeholder="Search parks by name, e.g. Central"
                    defaultValue={filters.search}
                    aria-label="Search parks"
                />
                <button type="submit" className="park-filters__submit">
                    Search
                </button>
            </form>

            <select
                className="park-filters__select"
                aria-label="Filter by borough"
                value={filters.borough}
                onChange={(event) => onChange({borough: event.target.value as Borough | ''})}
            >
                <option value="">All boroughs</option>
                {boroughs.map((borough) => (
                    <option key={borough} value={borough}>
                        {boroughNames[borough]}
                    </option>
                ))}
            </select>
        </div>
    )
}
