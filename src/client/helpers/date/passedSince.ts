import { formatDistance } from 'date-fns'
import { getStore } from 'client/store'

export default (timestamp: number): string => {
  //
  const { APP_LANG } = getStore().getState().environment

  return formatDistance(timestamp, Date.now(), {
    addSuffix: true,
    locale: require('date-fns/locale')[APP_LANG.toLowerCase()],
  })
}
