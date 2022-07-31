import { formatDistance } from 'date-fns'
import { geStore } from 'client/store'

export default (timestamp: number): string => {
  //
  const { APP_LANG } = geStore().getState().environment

  return formatDistance(timestamp, Date.now(), {
    addSuffix: true,
    locale: require('date-fns/locale')[APP_LANG.toLowerCase()],
  })
}
