import {create} from 'zustand'
import {persist} from 'zustand/middleware'
import type {Event} from '@/features/events/types'

export type FavoriteEvent = {
    id: string
    title: string
    startDate: string | null
    place: string
    note: string
}

type FavoritesState = {
    favorites: FavoriteEvent[]
    toggleFavorite: (event: Event) => void
    removeFavorite: (id: string) => void
    saveNote: (id: string, note: string) => void
}

function toFavorite(event: Event): FavoriteEvent {
    return {
        id: event.id,
        title: event.title,
        startDate: event.startDate,
        place: event.parkName ?? event.location ?? 'New York City',
        note: '',
    }
}

export const useFavoritesStore = create<FavoritesState>()(
    persist(
        (set) => ({
            favorites: [],

            toggleFavorite: (event) =>
                set((state) => {
                    const isSaved = state.favorites.some((favorite) => favorite.id === event.id)

                    return {
                        favorites: isSaved
                            ? state.favorites.filter((favorite) => favorite.id !== event.id)
                            : [toFavorite(event), ...state.favorites],
                    }
                }),

            removeFavorite: (id) =>
                set((state) => ({
                    favorites: state.favorites.filter((favorite) => favorite.id !== id),
                })),

            saveNote: (id, note) =>
                set((state) => ({
                    favorites: state.favorites.map((favorite) =>
                        favorite.id === id ? {...favorite, note} : favorite,
                    ),
                })),
        }),
        {name: 'planit:favorites'},
    ),
)
