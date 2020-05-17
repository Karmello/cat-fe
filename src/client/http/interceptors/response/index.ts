import { AxiosResponse } from 'axios'

import { setAuthToken } from 'client/helpers/index'
import { getStore } from 'client/store'
import { httpResponse } from 'client/store/actions'

export default (res: AxiosResponse) => {
  //
  const { dispatch } = getStore()

  dispatch(httpResponse(res))

  console.log(res.headers.get('x-auth-token'))
  // setAuthToken('')

  return res
}
