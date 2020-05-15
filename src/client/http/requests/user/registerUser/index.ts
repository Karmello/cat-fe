import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { TRegistrationFormValues } from 'utils/index'
import axios from 'client/http'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeUser } from 'client/store/actions'

export default async (formValues: TRegistrationFormValues): Promise<any> => {
  //
  const { dispatch } = getStore()

  const res = await Promise.all([
    axios.post(ApiUrlPath.RegisterUser, formValues),
    getDelayReqPromise(),
  ])

  dispatch(storeUser((res[0] as AxiosResponse).data))

  return res[0]
}
