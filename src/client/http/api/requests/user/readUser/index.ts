import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { PageKey, PageError } from 'utils/index'
import { getDelayReqPromise, getPageByKey } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeProfileUser, setError } from 'client/store/actions/index'
import { api } from 'client/http/index'
import { getHistory } from 'client/render/index'

export default (_id: string): Promise<any> => {
  //
  const { push } = getHistory()
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  if (!_id) return push(getPageByKey(PageKey.HomePage).path)

  return new Promise(async (resolve, reject) => {
    await Promise.all([
      api.get(API_PATH + ApiUrlPath.ReadUser, {
        params: {
          _id,
        },
      }),
      getDelayReqPromise(),
    ]).then(
      res => {
        // storing data
        dispatch(storeProfileUser((res[0] as AxiosResponse).data))

        resolve(res[0])
      },
      err => {
        // going to error page
        dispatch(setError(PageError.NoSuchUserError))
        push(getPageByKey(PageKey.ErrorPage).path)

        reject(err)
      }
    )
  })
}
