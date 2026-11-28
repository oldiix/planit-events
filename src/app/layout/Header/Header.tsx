import {Link, NavLink} from 'react-router'
import './Header.scss'

const navItems = [
    {to: '/events', label: 'Events'},
    {to: '/venues', label: 'Venues'},
    {to: '/favorites', label: 'Favorites'},
    {to: '/my-events', label: 'My events'},
]

function getLinkClassName({isActive}: { isActive: boolean }): string {
    return isActive ? 'header__link header__link--active' : 'header__link'
}

export default function Header() {
    return (
        <header className="header">
            <div className="header__inner">
                <Link to="/events" className="header__brand">
                    PlanIt<span className="header__brand-accent">.</span>
                </Link>

                <nav className="header__nav" aria-label="Main navigation">
                    {navItems.map((item) => (
                        <NavLink key={item.to} to={item.to} className={getLinkClassName}>
                            {item.label}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    )
}