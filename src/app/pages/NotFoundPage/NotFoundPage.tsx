import {Link} from 'react-router'
import PageHeader from '@/shared/ui/PageHeader/PageHeader'
import './NotFoundPage.scss'

export default function NotFoundPage() {
    return (
        <section className="not-found-page">
            <PageHeader title="Page not found" subtitle="This page does not exist or has been moved."/>
            <Link to="/events" className="not-found-page__link">
                Back to events
            </Link>
        </section>
    )
}