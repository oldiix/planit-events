import * as z from 'zod'

export const myEventSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'Title must be at least 3 characters')
        .max(80, 'Title must be at most 80 characters'),
    date: z.string().min(1, 'Choose a date'),
    time: z.string().min(1, 'Choose a time'),
    place: z
        .string()
        .trim()
        .min(2, 'Place is required')
        .max(80, 'Place must be at most 80 characters'),
    description: z
        .string()
        .trim()
        .max(300, 'Description must be at most 300 characters'),
})

export type MyEventFormData = z.infer<typeof myEventSchema>
