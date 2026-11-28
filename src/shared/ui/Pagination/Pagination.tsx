import './Pagination.scss'

type PaginationProps = {
    page: number
    totalPages: number
    onPageChange: (page: number) => void
}

export default function Pagination({page, totalPages, onPageChange}: PaginationProps) {
    return (
        <nav className="pagination" aria-label="Pagination">
            <button
                type="button"
                className="pagination__button"
                onClick={() => onPageChange(page - 1)}
                disabled={page <= 1}
            >
                Previous
            </button>
            <span className="pagination__info">
                Page {page} of {totalPages}
            </span>
            <button
                type="button"
                className="pagination__button"
                onClick={() => onPageChange(page + 1)}
                disabled={page >= totalPages}
            >
                Next
            </button>
        </nav>
    )
}
