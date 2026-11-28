import {useEffect} from 'react'
import {useToastStore} from './useToastStore'
import './Toast.scss'

const TOAST_DURATION = 3000

export default function Toast() {
    const toast = useToastStore((state) => state.toast)
    const hideToast = useToastStore((state) => state.hideToast)

    useEffect(() => {
        if (!toast) {
            return
        }

        const timerId = setTimeout(hideToast, TOAST_DURATION)
        return () => clearTimeout(timerId)
    }, [toast, hideToast])

    if (!toast) {
        return null
    }

    return (
        <div className={`toast toast--${toast.type}`} role="status">
            <span>{toast.message}</span>
            <button type="button" className="toast__close" onClick={hideToast} aria-label="Close notification">
                ×
            </button>
        </div>
    )
}
