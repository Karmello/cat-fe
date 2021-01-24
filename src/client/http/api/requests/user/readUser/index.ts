import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { getPageByKey } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeProfileUser } from 'client/store/actions/index'
import { api } from 'client/http/index'
import { getHistory } from 'client/render/index'

export default (_id: string): Promise<any> => {
  //
  const { push } = getHistory()
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  if (!_id) return push(getPageByKey(PageKey.HomePage).path)

  return new Promise(async (resolve, reject) => {
    await api
      .get(API_PATH + ApiUrlPath.ReadUser, {
        params: {
          _id,
        },
      })
      .then(
        res => {
          // storing data
          dispatch(storeProfileUser((res as AxiosResponse).data))
          resolve(res)
        },
        err => reject(err)
      )
  })
}
