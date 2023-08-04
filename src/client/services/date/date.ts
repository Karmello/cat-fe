import { formatDistance, format } from 'date-fns'

import { DATE_TIME_FORMAT } from 'atw-shared/utils'

export const passedSince = (timestamp: number, appLang: string): string => {
  if (!timestamp) return null

  return formatDistance(timestamp, Date.now(), {
    addSuffix: true,
    locale: require('date-fns/locale')[appLang.toLowerCase()],
  })
}

export const timestampToDateTime = (timestamp: number) => {
  return format(timestamp, DATE_TIME_FORMAT)
}
