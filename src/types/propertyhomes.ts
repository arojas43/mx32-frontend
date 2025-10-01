export interface PropertyHomes {
  name: string
  slug: string
  images: Array<{
    src: string
  }>
  descriptionText: string
  location?: string
  rate?: string
}
