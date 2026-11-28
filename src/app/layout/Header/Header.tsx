import {Link, NavLink} from 'react-router'
import {useFavoritesStore} from '@/features/favorites/store/useFavoritesStore'
import ThemeToggle from '@/shared/ui/ThemeToggle/ThemeToggle'
import './Header.scss'

const navItems = [
    {to: '/events', label: 'Events'},
    {to: '/parks', label: 'Parks'},
    {to: '/favorites', label: 'Favorites'},
    {to: '/my-events', label: 'My events'},
]

function getLinkClassName({isActive}: { isActive: boolean }): string {
    return isActive ? 'header__link header__link--active' : 'header__link'
}

export default function Header() {
    const favoritesCount = useFavoritesStore((state) => state.favorites.length)

    return (
        <header className="header">
            <div className="header__inner">
                <Link to="/events" className="header__brand">
                    PlanIt<span className="header__brand-accent">.</span>
                </Link>

                <div className="header__actions">
                    <nav className="header__nav" aria-label="Main navigation">
                        {navItems.map((item) => (
                            <NavLink key={item.to} to={item.to} className={getLinkClassName}>
                                {item.label}
                                {item.to === '/favorites' && favoritesCount > 0 && (
                                    <span className="header__count">{favoritesCount}</span>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <ThemeToggle/>
                </div>
            </div>
        </header>
    )
}