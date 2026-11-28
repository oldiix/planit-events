import type {Event} from '@/features/events/types'
import {useFavoritesStore} from '../../store/useFavoritesStore'
import './FavoriteButton.scss'

type FavoriteButtonProps = {
    event: Event
}

export default function FavoriteButton({event}: FavoriteButtonProps) {
    const isSaved = useFavoritesStore((state) => state.favorites.some((favorite) => favorite.id === event.id))
    const toggleFavorite = useFavoritesStore((state) => state.toggleFavorite)

    return (
        <button
            type="button"
            className={isSaved ? 'favorite-button favorite-button--saved' : 'favorite-button'}
            aria-pressed={isSaved}
            onClick={() => toggleFavorite(event)}
        >
            {isSaved ? 'Saved' : 'Save'}
        </button>
    )
}
