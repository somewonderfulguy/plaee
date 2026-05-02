import { useQuery, type UseQueryOptions } from '@tanstack/react-query'

import type { EventListItem, Event } from './eventsTypes'
import type { Category } from '../types'

export const useEventsList = <TData = EventListItem[]>(
  category: Category,
  options?: Omit<UseQueryOptions<EventListItem[], unknown, TData>, 'queryKey'>,
) =>
  useQuery({
    queryKey: ['events', 'list', category],
    ...options,
  })

export const useEvent = <TData = Event>(
  id: string,
  options?: Omit<UseQueryOptions<Event, unknown, TData>, 'queryKey'>,
) =>
  useQuery({
    queryKey: ['events', 'detail', id],
    ...options,
  })
