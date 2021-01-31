import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { navigateTo } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeProfileData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (_id: string): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  if (!_id) {
    navigateTo(PageKey.HomePage)
    return
  }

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
          dispatch(storeProfileData((res as AxiosResponse).data))
          resolve(res)
        },
        err => reject(err)
      )
  })
}
