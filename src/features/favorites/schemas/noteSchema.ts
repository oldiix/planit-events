import * as z from 'zod'

export const noteSchema = z.object({
    note: z
        .string()
        .trim()
        .min(1, 'Note cannot be empty')
        .max(200, 'Note must be at most 200 characters'),
})

export type NoteFormData = z.infer<typeof noteSchema>
