'use client'

import { ErrorMessage } from '@/components'

import { type EventListItem, useEventsList } from '../../api'
import { Category } from '../../types'
import { EventCard } from '../EventCard'

type Props = {
  initialEvents: EventListItem[]
  category: Category
  pollingFn: () => Promise<EventListItem[]>
}

export const EventsGridClient = ({
  initialEvents,
  category,
  pollingFn,
}: Props) => {
  const {
    data: events = [],
    isError,
    refetch,
  } = useEventsList(category, {
    initialData: initialEvents,
    queryFn: pollingFn,
    refetchInterval: 3000,
  })

  if (isError) {
    return (
      <ErrorMessage
        onRetry={() => refetch()}
        title="Could not load events"
        message="Something went wrong while updating the events list. Please try again."
      />
    )
  }

  return events.map((event) => <EventCard key={event.id} event={event} />)
}
