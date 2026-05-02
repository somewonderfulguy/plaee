import { request } from '@/utils'

import { Event, EventListItem } from './eventsTypes'
import { Category } from '../types'

const baseEventsUrl = 'https://gamma-api.polymarket.com/events'

export const getEvents = (category?: Exclude<Category, 'all'>) => {
  const params = new URLSearchParams({ closed: 'false' })

  if (category) params.set('tag_slug', category)

  return request<EventListItem[]>(`${baseEventsUrl}?${params.toString()}`, {
    cache: 'no-store',
  })
}

export const getEventBySlug = (slug: string) =>
  request<Event>(`${baseEventsUrl}/slug/${slug}`, { cache: 'no-store' })
