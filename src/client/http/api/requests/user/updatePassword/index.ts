import { ApiUrlPath } from 'shared/utils/index'
import { TUpdatePasswordFormValues } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { api } from 'client/http/index'

export default async (formValues: TUpdatePasswordFormValues): Promise<any> => {
  //
  const { getState } = getStore()

  const {
    environment: { API_PATH },
    remoteData: { user },
  } = getState()

  const res = await Promise.all([
    api.put(API_PATH + ApiUrlPath.UpdatePassword, {
      _id: user._id,
      ...formValues,
    }),
    getDelayReqPromise(),
  ])

  return res[0]
}
