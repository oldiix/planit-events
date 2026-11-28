import {Outlet} from 'react-router'
import Header from '../Header/Header'
import './AppLayout.scss'

export default function AppLayout() {
    return (
        <div className="app-layout">
            <Header/>

            <main className="app-layout__main">
                <Outlet/>
            </main>

            <footer className="app-layout__footer">
                Event data: NYC Parks Events, NYC Open Data
            </footer>
        </div>
    )
}