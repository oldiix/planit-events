import {Suspense, useEffect} from 'react'
import {Outlet} from 'react-router'
import {useThemeStore} from '@/shared/theme/useThemeStore'
import StatusMessage from '@/shared/ui/StatusMessage/StatusMessage'
import Toast from '@/shared/ui/Toast/Toast'
import Header from '../Header/Header'
import './AppLayout.scss'

export default function AppLayout() {
    const theme = useThemeStore((state) => state.theme)

    useEffect(() => {
        document.documentElement.dataset.theme = theme
    }, [theme])

    return (
        <div className="app-layout">
            <Header/>

            <main className="app-layout__main">
                <Suspense fallback={<StatusMessage variant="loading" title="Loading page..."/>}>
                    <Outlet/>
                </Suspense>
            </main>

            <footer className="app-layout__footer">
                Event data: NYC Parks Events, NYC Open Data
            </footer>

            <Toast/>
        </div>
    )
}