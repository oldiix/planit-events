export type Borough = 'B' | 'M' | 'Q' | 'X' | 'R'

export const boroughNames: Record<Borough, string> = {
    B: 'Brooklyn',
    M: 'Manhattan',
    Q: 'Queens',
    X: 'Bronx',
    R: 'Staten Island',
}

export function toBorough(parkId: string | null): Borough | null {
    const letter = parkId?.charAt(0).toUpperCase()
    return letter && letter in boroughNames ? (letter as Borough) : null
}
