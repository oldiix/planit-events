import {useThemeStore} from '@/shared/theme/useThemeStore'
import './ThemeToggle.scss'

export default function ThemeToggle() {
    const theme = useThemeStore((state) => state.theme)
    const toggleTheme = useThemeStore((state) => state.toggleTheme)
    const nextTheme = theme === 'dark' ? 'light' : 'dark'

    return (
        <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${nextTheme} theme`}
            title={`Switch to ${nextTheme} theme`}
        >
            {theme === 'dark' ? 'Light' : 'Dark'}
        </button>
    )
}
