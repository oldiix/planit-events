import {create} from 'zustand'

export type ToastType = 'success' | 'error'

type ToastMessage = {
    id: number
    message: string
    type: ToastType
}

type ToastState = {
    toast: ToastMessage | null
    showToast: (message: string, type?: ToastType) => void
    hideToast: () => void
}

export const useToastStore = create<ToastState>()((set) => ({
    toast: null,
    showToast: (message, type = 'success') => set({toast: {id: Date.now(), message, type}}),
    hideToast: () => set({toast: null}),
}))
