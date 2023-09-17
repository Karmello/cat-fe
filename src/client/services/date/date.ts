import { formatDistanceToNow, formatDuration, intervalToDuration, format } from 'date-fns'

import { DATE_TIME_FORMAT } from 'client/utils'

export const humanizeFromToNow = (timestamp: number, appLang: string): string => {
  if (!timestamp) {
    return null
  }

  return formatDistanceToNow(timestamp, {
    addSuffix: true,
    locale: require('date-fns/locale')[appLang.toLowerCase()],
  })
}

export const humanizeDuration = (
  date: number,
  baseDate: number,
  appLang: string
): string => {
  if (!date || !baseDate) {
    return null
  }

  return formatDuration(
    intervalToDuration({
      start: baseDate,
      end: date,
    }),
    {
      locale: require('date-fns/locale')[appLang.toLowerCase()],
    }
  )
}

export const formatTimestamp = (timestamp: number, appLang: string) => {
  if (!timestamp) {
    return null
  }

  return format(timestamp, DATE_TIME_FORMAT, {
    locale: require('date-fns/locale')[appLang.toLowerCase()],
  })
}
