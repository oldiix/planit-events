import {useNavigate} from 'react-router'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import FavoriteItem from '../../components/FavoriteItem/FavoriteItem'
import {useFavoritesStore} from '../../store/useFavoritesStore'
import './FavoritesPage.scss'

export default function FavoritesPage() {
    const favorites = useFavoritesStore((state) => state.favorites)
    const navigate = useNavigate()

    return (
        <section>
            <PageHeader title="Favorites" subtitle="Events you saved, with your notes"/>

            {favorites.length === 0 ? (
                <StatusMessage
                    variant="empty"
                    title="No favorites yet."
                    text="Open an event and press Save to keep it here."
                    actionLabel="Browse events"
                    onAction={() => navigate('/events')}
                />
            ) : (
                <ul className="favorites-page__list">
                    {favorites.map((favorite) => (
                        <FavoriteItem key={favorite.id} favorite={favorite}/>
                    ))}
                </ul>
            )}
        </section>
    )
}
