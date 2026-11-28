import type {SubmitEvent} from 'react'
import {boroughNames} from '@/shared/boroughs'
import type {Borough} from '@/shared/boroughs'
import {eventCategories} from '../../categories'
import type {EventFilters as Filters, EventSort} from '../../types'
import './EventFilters.scss'

type EventFiltersProps = {
    filters: Filters
    onChange: (changes: Partial<Filters>) => void
}

const boroughs = Object.keys(boroughNames) as Borough[]

export default function EventFilters({filters, onChange}: EventFiltersProps) {
    function handleSearch(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault()
        const formData = new FormData(event.currentTarget)
        onChange({search: String(formData.get('search')).trim()})
    }

    return (
        <div className="event-filters">
            <form className="event-filters__search" role="search" onSubmit={handleSearch}>
                <input
                    key={filters.search}
                    type="search"
                    name="search"
                    className="event-filters__input"
                    placeholder="Search events, e.g. yoga"
                    defaultValue={filters.search}
                    aria-label="Search events"
                />
                <button type="submit" className="event-filters__submit">
                    Search
                </button>
            </form>

            <div className="event-filters__selects">
                <select
                    className="event-filters__select"
                    aria-label="Filter by category"
                    value={filters.category}
                    onChange={(event) => onChange({category: event.target.value})}
                >
                    <option value="">All categories</option>
                    {eventCategories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>

                <select
                    className="event-filters__select"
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

                <select
                    className="event-filters__select"
                    aria-label="Sort events"
                    value={filters.sort}
                    onChange={(event) => onChange({sort: event.target.value as EventSort})}
                >
                    <option value="date">Soonest first</option>
                    <option value="title">By title</option>
                </select>
            </div>
        </div>
    )
}
