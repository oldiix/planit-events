export function formatDateTime(value: string | null): string {
    if (!value) {
        return 'Date to be announced'
    }

    return new Date(value).toLocaleString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    })
}
