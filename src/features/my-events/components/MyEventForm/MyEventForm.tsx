import {useForm} from 'react-hook-form'
import {zodResolver} from '@hookform/resolvers/zod'
import {myEventSchema} from '../../schemas/myEventSchema'
import type {MyEventFormData} from '../../schemas/myEventSchema'
import './MyEventForm.scss'

type MyEventFormProps = {
    heading: string
    submitLabel: string
    defaultValues: MyEventFormData
    isPending: boolean
    onSubmit: (data: MyEventFormData) => void
    onCancel: () => void
}

export default function MyEventForm({heading, submitLabel, defaultValues, isPending, onSubmit, onCancel}: MyEventFormProps) {
    const {
        register,
        handleSubmit,
        formState: {errors},
    } = useForm<MyEventFormData>({
        resolver: zodResolver(myEventSchema),
        defaultValues,
    })

    return (
        <form className="my-event-form" onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2 className="my-event-form__heading">{heading}</h2>

            <div className="my-event-form__field">
                <label className="my-event-form__label" htmlFor="my-event-title">
                    Title
                </label>
                <input
                    id="my-event-title"
                    type="text"
                    className={errors.title ? 'my-event-form__input my-event-form__input--invalid' : 'my-event-form__input'}
                    placeholder="e.g. Picnic with friends"
                    aria-invalid={Boolean(errors.title)}
                    aria-describedby={errors.title ? 'my-event-title-error' : undefined}
                    {...register('title')}
                />
                {errors.title && (
                    <p id="my-event-title-error" className="my-event-form__error" role="alert">
                        {errors.title.message}
                    </p>
                )}
            </div>

            <div className="my-event-form__row">
                <div className="my-event-form__field">
                    <label className="my-event-form__label" htmlFor="my-event-date">
                        Date
                    </label>
                    <input
                        id="my-event-date"
                        type="date"
                        className={errors.date ? 'my-event-form__input my-event-form__input--invalid' : 'my-event-form__input'}
                        aria-invalid={Boolean(errors.date)}
                        aria-describedby={errors.date ? 'my-event-date-error' : undefined}
                        {...register('date')}
                    />
                    {errors.date && (
                        <p id="my-event-date-error" className="my-event-form__error" role="alert">
                            {errors.date.message}
                        </p>
                    )}
                </div>

                <div className="my-event-form__field">
                    <label className="my-event-form__label" htmlFor="my-event-time">
                        Time
                    </label>
                    <input
                        id="my-event-time"
                        type="time"
                        className={errors.time ? 'my-event-form__input my-event-form__input--invalid' : 'my-event-form__input'}
                        aria-invalid={Boolean(errors.time)}
                        aria-describedby={errors.time ? 'my-event-time-error' : undefined}
                        {...register('time')}
                    />
                    {errors.time && (
                        <p id="my-event-time-error" className="my-event-form__error" role="alert">
                            {errors.time.message}
                        </p>
                    )}
                </div>
            </div>

            <div className="my-event-form__field">
                <label className="my-event-form__label" htmlFor="my-event-place">
                    Place
                </label>
                <input
                    id="my-event-place"
                    type="text"
                    className={errors.place ? 'my-event-form__input my-event-form__input--invalid' : 'my-event-form__input'}
                    placeholder="e.g. Central Park, Sheep Meadow"
                    aria-invalid={Boolean(errors.place)}
                    aria-describedby={errors.place ? 'my-event-place-error' : undefined}
                    {...register('place')}
                />
                {errors.place && (
                    <p id="my-event-place-error" className="my-event-form__error" role="alert">
                        {errors.place.message}
                    </p>
                )}
            </div>

            <div className="my-event-form__field">
                <label className="my-event-form__label" htmlFor="my-event-description">
                    Description
                </label>
                <textarea
                    id="my-event-description"
                    rows={3}
                    className={errors.description ? 'my-event-form__input my-event-form__input--invalid' : 'my-event-form__input'}
                    placeholder="What are you planning?"
                    aria-invalid={Boolean(errors.description)}
                    aria-describedby={errors.description ? 'my-event-description-error' : undefined}
                    {...register('description')}
                />
                {errors.description && (
                    <p id="my-event-description-error" className="my-event-form__error" role="alert">
                        {errors.description.message}
                    </p>
                )}
            </div>

            <div className="my-event-form__actions">
                <button type="button" className="my-event-form__cancel" onClick={onCancel} disabled={isPending}>
                    Cancel
                </button>
                <button type="submit" className="my-event-form__submit" disabled={isPending}>
                    {isPending ? 'Saving...' : submitLabel}
                </button>
            </div>
        </form>
    )
}
