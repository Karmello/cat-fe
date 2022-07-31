import { AxiosResponse } from 'axios'
import get from 'lodash/get'

import { REQUEST_DELAY } from 'client/utils'

export default (res: AxiosResponse) => {
  //
  const start = get(res, 'config.start', null)

  if (start) {
    const requestTime = Date.now() - res.config.start
    const extraDelay = REQUEST_DELAY - requestTime

    if (extraDelay > 0) {
      return new Promise(resolve => setTimeout(resolve, extraDelay))
    } else {
      return Promise.resolve()
    }
  } else {
    return Promise.resolve()
  }
}
