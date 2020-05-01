import { AxiosResponse } from 'axios'

import { getStore } from 'client/store'
import { httpResponse } from 'client/store/actions'

export default (res: AxiosResponse) => {
  //
  const { dispatch } = getStore()
  dispatch(httpResponse(res))

  return res
}
