import { formatDistance, format } from 'date-fns'

import { DATE_TIME_FORMAT, USER_MIN_AGE } from 'atw-shared/utils'
import { getStore } from 'client/store'

export default () => {
  const passedSince = (timestamp: number): string => {
    if (!timestamp) return null
    const { APP_LANG } = getStore().getState().environment

    return formatDistance(timestamp, Date.now(), {
      addSuffix: true,
      locale: require('date-fns/locale')[APP_LANG.toLowerCase()],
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
