import {Navigate, Route, Routes} from 'react-router'
import EventDetailsPage from '@/features/events/pages/EventDetailsPage'
import EventsPage from '@/features/events/pages/EventsPage'
import FavoritesPage from '@/features/favorites/pages/FavoritesPage'
import MyEventsPage from '@/features/my-events/pages/MyEventsPage'
import VenueDetailsPage from '@/features/venues/pages/VenueDetailsPage'
import VenuesPage from '@/features/venues/pages/VenuesPage'
import AppLayout from './layout/AppLayout/AppLayout'
import NotFoundPage from './pages/NotFoundPage/NotFoundPage'

export default function App() {
    return (
        <Routes>
            <Route element={<AppLayout/>}>
                <Route index element={<Navigate to="/events" replace/>}/>
                <Route path="events" element={<EventsPage/>}/>
                <Route path="events/:eventId" element={<EventDetailsPage/>}/>
                <Route path="venues" element={<VenuesPage/>}/>
                <Route path="venues/:venueName" element={<VenueDetailsPage/>}/>
                <Route path="favorites" element={<FavoritesPage/>}/>
                <Route path="my-events" element={<MyEventsPage/>}/>
                <Route path="*" element={<NotFoundPage/>}/>
            </Route>
        </Routes>
    )
}