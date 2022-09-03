import { formatDistance, format } from 'date-fns'

import { DATE_TIME_FORMAT } from 'atw-shared/utils'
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

  return {
    passedSince,
    timestampToDateTime,
  }
}
