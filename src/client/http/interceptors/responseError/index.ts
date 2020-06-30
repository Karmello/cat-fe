import { AxiosError } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { getStore } from 'client/store'
import { httpResponseError, toggleLoading } from 'client/store/actions'
import { getPageByKey } from 'client/helpers'
import { getHistory } from 'client/render'
import { PageKey, REQUEST_DELAY } from 'utils/index'

type TErrJson = {
  config: {
    url: string
  }
}

export default (err: AxiosError) => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()
  const errJson = err.toJSON() as TErrJson

  return new Promise((resolve, reject) => {
    //
    setTimeout(() => {
      //
      dispatch(httpResponseError(err))
      dispatch(toggleLoading(false))

      if (
        ![ApiUrlPath.AuthenticateUser, ApiUrlPath.RegisterUser, ApiUrlPath.UpdateUser].includes(
          errJson.config.url as ApiUrlPath
        )
      ) {
        push(getPageByKey(PageKey.ErrorPage).path)
      }

      reject(err)
      //
    }, REQUEST_DELAY)
  })
}
