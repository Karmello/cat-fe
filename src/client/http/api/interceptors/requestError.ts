import { AxiosError } from 'axios'

import { AppError } from 'atw-shared/utils'
import { PageKey } from 'client/utils'
import { getStore } from 'client/store'
import { getDelayReqPromise } from 'client/helpers'
import { toggleLoading, setError } from 'client/store/actions'
import { usePage } from 'client/hooks'

export default async (err: AxiosError) => {
  const { navigateTo } = usePage()
  const { dispatch } = getStore()

  await getDelayReqPromise(err.response)

  // turning off app loader
  dispatch(toggleLoading(false))
  // going to error page
  dispatch(setError(AppError.SomethingWentWrong))
  navigateTo(PageKey.ErrorPage)

  return Promise.reject(err)
}
