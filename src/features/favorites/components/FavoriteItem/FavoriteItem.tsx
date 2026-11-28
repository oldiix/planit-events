import {useState} from 'react'
import {Link} from 'react-router'
import {formatDateTime} from '@/shared/utils/formatDate'
import {useFavoritesStore} from '../../store/useFavoritesStore'
import type {FavoriteEvent} from '../../store/useFavoritesStore'
import NoteForm from '../NoteForm/NoteForm'
import './FavoriteItem.scss'

type FavoriteItemProps = {
    favorite: FavoriteEvent
}

export default function FavoriteItem({favorite}: FavoriteItemProps) {
    const removeFavorite = useFavoritesStore((state) => state.removeFavorite)
    const saveNote = useFavoritesStore((state) => state.saveNote)
    const [isEditing, setIsEditing] = useState(false)

    function handleSave(note: string) {
        saveNote(favorite.id, note)
        setIsEditing(false)
    }

    return (
        <li className="favorite-item">
            <p className="favorite-item__date">{formatDateTime(favorite.startDate)}</p>
            <h2 className="favorite-item__title">
                <Link to={`/events/${favorite.id}`} className="favorite-item__link">
                    {favorite.title}
                </Link>
            </h2>
            <p className="favorite-item__place">{favorite.place}</p>

            {isEditing ? (
                <NoteForm
                    id={favorite.id}
                    defaultNote={favorite.note}
                    onSave={handleSave}
                    onCancel={() => setIsEditing(false)}
                />
            ) : (
                <>
                    {favorite.note && <p className="favorite-item__note">{favorite.note}</p>}
                    <div className="favorite-item__actions">
                        <button type="button" className="favorite-item__button" onClick={() => setIsEditing(true)}>
                            {favorite.note ? 'Edit note' : 'Add note'}
                        </button>
                        <button
                            type="button"
                            className="favorite-item__button favorite-item__button--danger"
                            onClick={() => removeFavorite(favorite.id)}
                        >
                            Remove
                        </button>
                    </div>
                </>
            )}
        </li>
    )
}
