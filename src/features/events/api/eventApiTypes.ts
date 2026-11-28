type ApiLink = {
    url: string
}
export type ApiEventRecord = {
    guid: string
    title: string
    description?: string
    starttime?: string
    endtime: string
    location?: string
    parkids?: string
    parknames?: string
    categories?: string
    image?: ApiLink
    registration_url?: ApiLink
    registration_description?: string
    instructor?: string
    contact_phone?: string
    link: ApiLink
}
