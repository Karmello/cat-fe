import { AxiosError } from 'axios'

import { ApiUrlPath, Env } from 'shared/utils/index'
import { PageKey, REQUEST_DELAY } from 'utils/index'
import { getStore } from 'client/store'
import { httpResponseError, toggleLoading, setCurrentQuestionId } from 'client/store/actions'
import { getPageByKey } from 'client/helpers'
import { getHistory } from 'client/render'

type TErrJson = {
  config: {
    url: string
  }
}

export default (err: AxiosError) => {
  //
  const { dispatch } = getStore()
  const { push } = getHistory()

  return new Promise((resolve, reject) => {
    //
    const errJson = err.toJSON() as TErrJson
    const url = new URL(errJson.config.url)

    setTimeout(() => {
      //
      dispatch(httpResponseError(err))
      dispatch(toggleLoading(false))
      dispatch(setCurrentQuestionId(null))

      if (
        ![
          ApiUrlPath.AuthenticateUser,
          ApiUrlPath.RegisterUser,
          ApiUrlPath.UpdateUser,
          ApiUrlPath.UpdatePassword,
        ].includes(url.pathname as ApiUrlPath)
      ) {
        push(getPageByKey(PageKey.ErrorPage).path)
      }

      if (process.env.NODE_ENV !== Env.Test) reject(err)
      //
    }, REQUEST_DELAY)
  })
}
