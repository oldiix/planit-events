import {Navigate, Route, Routes} from 'react-router'
import EventDetailsPage from '@/features/events/pages/EventDetailsPage/EventDetailsPage'
import EventsPage from '@/features/events/pages/EventsPage/EventsPage'
import FavoritesPage from '@/features/favorites/pages/FavoritesPage/FavoritesPage'
import MyEventsPage from '@/features/my-events/pages/MyEventsPage/MyEventsPage'
import ParkDetailsPage from '@/features/parks/pages/ParkDetailsPage/ParkDetailsPage'
import ParksPage from '@/features/parks/pages/ParksPage/ParksPage'
import AppLayout from './layout/AppLayout/AppLayout'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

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