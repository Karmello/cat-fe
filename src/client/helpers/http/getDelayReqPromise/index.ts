import { AxiosResponse } from 'axios'

import { REQUEST_DELAY } from 'utils/index'

export default (res: AxiosResponse) => {
  //
  const requestTime = Date.now() - res.config.start
  const extraDelay = REQUEST_DELAY - requestTime

  if (extraDelay > 0) {
    return new Promise(resolve => setTimeout(resolve, extraDelay))
  } else {
    return Promise.resolve()
  }
}
