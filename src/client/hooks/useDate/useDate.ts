import { formatDistance, format } from 'date-fns'

import { DATE_TIME_FORMAT, USER_MIN_AGE } from 'atw-shared/utils'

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

  const getNewUserMaxDateOfBirth = (): Date => {
    const date = new Date()
    const fullYear = date.getFullYear()
    date.setFullYear(fullYear - USER_MIN_AGE)
    return date
  }

  return {
    passedSince,
    timestampToDateTime,
    getNewUserMaxDateOfBirth,
  }
}
