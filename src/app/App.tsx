import {lazy} from 'react'
import {Navigate, Route, Routes} from 'react-router'
import AppLayout from './layout/AppLayout/AppLayout'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

const EventsPage = lazy(() => import('@/features/events/pages/EventsPage/EventsPage'))
const EventDetailsPage = lazy(() => import('@/features/events/pages/EventDetailsPage/EventDetailsPage'))
const ParksPage = lazy(() => import('@/features/parks/pages/ParksPage/ParksPage'))
const ParkDetailsPage = lazy(() => import('@/features/parks/pages/ParkDetailsPage/ParkDetailsPage'))
const FavoritesPage = lazy(() => import('@/features/favorites/pages/FavoritesPage/FavoritesPage'))
const MyEventsPage = lazy(() => import('@/features/my-events/pages/MyEventsPage/MyEventsPage'))

export default function App() {
    return (
        <Routes>
            <Route element={<AppLayout/>}>
                <Route index element={<Navigate to="/events" replace/>}/>
                <Route path="events" element={<EventsPage/>}/>
                <Route path="events/:eventId" element={<EventDetailsPage/>}/>
                <Route path="parks" element={<ParksPage/>}/>
                <Route path="parks/:parkId" element={<ParkDetailsPage/>}/>
                <Route path="favorites" element={<FavoritesPage/>}/>
                <Route path="my-events" element={<MyEventsPage/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Route>
        </Routes>
    )
}
