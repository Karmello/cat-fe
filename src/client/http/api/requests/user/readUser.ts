import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'atw-shared/utils'
import { PageKey, ProfileData } from 'client/utils'
import { getStore } from 'client/store'
import { storeProfileData } from 'client/store/actions'
import { api } from 'client/http'
import { usePage } from 'client/hooks'

export default (_id: string): Promise<{ data: ProfileData }> => {
  const { navigateTo } = usePage()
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
