import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {getErrorMessage} from '@/shared/api/errors'
import {useToastStore} from '@/shared/ui/Toast/useToastStore'
import type {MyEventFormData} from '../schemas/myEventSchema'
import {myEventRepository} from './myEventRepository'

const myEventsKey = ['my-events']

export function useMyEventsQuery() {
    return useQuery({
        queryKey: myEventsKey,
        queryFn: () => myEventRepository.getAll(),
    })
}

export function useCreateMyEvent() {
    const queryClient = useQueryClient()
    const showToast = useToastStore((state) => state.showToast)

    return useMutation({
        mutationFn: (data: MyEventFormData) => myEventRepository.create(data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: myEventsKey})
            showToast('Event created')
        },
        onError: (error) => showToast(getErrorMessage(error), 'error'),
    })
}

export function useUpdateMyEvent() {
    const queryClient = useQueryClient()
    const showToast = useToastStore((state) => state.showToast)

    return useMutation({
        mutationFn: ({id, data}: { id: string; data: MyEventFormData }) => myEventRepository.update(id, data),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: myEventsKey})
            showToast('Event updated')
        },
        onError: (error) => showToast(getErrorMessage(error), 'error'),
    })
}

export function useDeleteMyEvent() {
    const queryClient = useQueryClient()
    const showToast = useToastStore((state) => state.showToast)

    return useMutation({
        mutationFn: (id: string) => myEventRepository.remove(id),
        onSuccess: () => {
            queryClient.invalidateQueries({queryKey: myEventsKey})
            showToast('Event deleted')
        },
        onError: (error) => showToast(getErrorMessage(error), 'error'),
    })
}
