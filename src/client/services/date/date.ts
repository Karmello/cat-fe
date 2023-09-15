import { formatDistanceToNow, formatDuration, intervalToDuration } from 'date-fns'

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
