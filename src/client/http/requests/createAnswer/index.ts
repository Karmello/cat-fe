import { AxiosResponse } from 'axios'
import values from 'lodash/values'
import toPairs from 'lodash/toPairs'
import sortBy from 'lodash/sortBy'
import fromPairs from 'lodash/fromPairs'

import axios from 'client/http'
import { getStore } from 'client/store'
import { T_AnswerModel, ApiUrlPath, MIN_LOAD_TIME } from 'utils/index'

export default async (body: T_AnswerModel): Promise<any> => {
  //
  const { dispatch } = getStore()

  const transformedBody = values(fromPairs(sortBy(toPairs(body), 0)))
    .map((v, i) => (v ? i : null))
    .filter(v => v !== null)

  console.log('>>>', transformedBody)

  const res = await Promise.all([
    axios.post(ApiUrlPath.CreateAnswer, transformedBody),
    new Promise(resolve => setTimeout(resolve, MIN_LOAD_TIME)),
  ])

  // dispatch(storeQuestion((res[0] as AxiosResponse).data))
  return res[0]
}
