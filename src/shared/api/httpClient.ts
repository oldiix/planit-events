export class HttpError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.name = 'HttpError'
        this.status = status
    }
}

async function readErrorMessage(response: Response): Promise<string> {
    try {
        const data = (await response.json()) as { message?: string }
        return data.message ?? `Request failed with status ${response.status}`
    } catch {
        return `Request failed with status ${response.status}`
    }
}

export async function getJson<T>(url: string, signal?: AbortSignal): Promise<T> {
    const response = await fetch(url, {signal})

    if (!response.ok) {
        throw new HttpError(response.status, await readErrorMessage(response))
    }

    return (await response.json()) as T
}
