import { AxiosResponse } from 'axios'

import { ApiUrlPath, HttpMethod } from 'shared/utils/index'
import { TSaveUserFormValues } from 'utils/index'
import axios from 'client/http'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeUser } from 'client/store/actions'

export default async (formValues: TSaveUserFormValues, isUserNew: boolean): Promise<any> => {
  //
  const { dispatch } = getStore()

  const res = await Promise.all([
    axios[isUserNew ? HttpMethod.Post : HttpMethod.Put](
      isUserNew ? ApiUrlPath.RegisterUser : ApiUrlPath.UpdateUser,
      formValues
    ),
    getDelayReqPromise(),
  ])

  dispatch(storeUser((res[0] as AxiosResponse).data))

  return res[0]
}
