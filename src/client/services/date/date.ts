import formatDistanceToNow from 'date-fns/formatDistanceToNow'
import formatDuration from 'date-fns/formatDuration'
import intervalToDuration from 'date-fns/intervalToDuration'
import format from 'date-fns/format'
import pl from 'date-fns/locale/pl'
import en from 'date-fns/locale/en-US'

import { DATE_TIME_FORMAT } from 'client/utils'

const locales = { pl, en }

export const humanizeFromToNow = (timestamp: number, appLang: string): string => {
  if (!timestamp) {
    return null
  }

  return formatDistanceToNow(timestamp, {
    addSuffix: true,
    locale: locales[appLang.toLowerCase()],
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
      locale: locales[appLang.toLowerCase()],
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
