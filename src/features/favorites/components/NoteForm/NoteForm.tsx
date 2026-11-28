import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {noteSchema} from '../../schemas/noteSchema'
import type {NoteFormData} from '../../schemas/noteSchema'
import './NoteForm.scss'

type NoteFormProps = {
    id: string
    defaultNote: string
    onSave: (note: string) => void
    onCancel: () => void
}

export default function NoteForm({id, defaultNote, onSave, onCancel}: NoteFormProps) {
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<NoteFormData>({
        resolver: zodResolver(noteSchema),
        defaultValues: {note: defaultNote},
    })

    function onSubmit(data: NoteFormData) {
        onSave(data.note)
    }

    return (
        <form className="note-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <label className="note-form__label" htmlFor={`note-${id}`}>
                Your note
            </label>
            <textarea
                id={`note-${id}`}
                className={errors.note ? 'note-form__input note-form__input--invalid' : 'note-form__input'}
                rows={3}
                placeholder="e.g. Go with friends, bring water"
                aria-invalid={Boolean(errors.note)}
                aria-describedby={errors.note ? `note-${id}-error` : undefined}
                {...register('note')}
            />
            {errors.note && (
                <p id={`note-${id}-error`} className="note-form__error" role="alert">
                    {errors.note.message}
                </p>
            )}

            <div className="note-form__actions">
                <button type="button" className="note-form__cancel" onClick={onCancel}>
                    Cancel
                </button>
                <button type="submit" className="note-form__submit">
                    Save note
                </button>
            </div>
        </form>
    )
}
