import { ApiUrlPath } from 'shared/utils/index'
import { TUpdatePasswordFormValues } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { api } from 'client/http/index'

export default async (formValues: TUpdatePasswordFormValues): Promise<any> => {
  //
  const { getState } = getStore()
  const { API_URL } = getState().environment

  const res = await Promise.all([
    api.put(API_URL + ApiUrlPath.UpdatePassword, formValues),
    getDelayReqPromise(),
  ])

  return res[0]
}
