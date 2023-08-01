import { formatDistance, format } from 'date-fns'

import { DATE_TIME_FORMAT } from 'atw-shared/utils'

export default () => {
  const passedSince = (timestamp: number, appLang: string): string => {
    if (!timestamp) return null

    return formatDistance(timestamp, Date.now(), {
      addSuffix: true,
      locale: require('date-fns/locale')[appLang.toLowerCase()],
    })
  }

  const timestampToDateTime = (timestamp: number) => {
    return format(timestamp, DATE_TIME_FORMAT)
  }

  return {
    passedSince,
    timestampToDateTime,
  }
}
