import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { PageKey, TProfileData } from 'utils/index'
import { navigateTo } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeProfileData } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (_id: string): Promise<{ data: TProfileData }> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment

  if (!_id) {
    navigateTo(PageKey.HomePage)
    return
  }

  return new Promise((resolve, reject) => {
    api
      .get(API_PATH + ApiUrlPath.User, {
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
