// import { AxiosResponse } from 'axios'

// import { ApiUrlPath } from 'shared/utils/index'
// import { getDelayReqPromise } from 'client/helpers'
// import { getStore } from 'client/store'
// import { storeQuestionsData } from 'client/store/actions'
// import { api } from 'client/http/index'

// export default async (pageNo: number): Promise<any> => {
//   //
//   const { dispatch, getState } = getStore()
//   const { API_URL } = getState().environment

//   const res = await Promise.all([
//     api.get(API_URL + ApiUrlPath.ReadOwnAnsweredQuestions, {
//       params: {
//         pageNo,
//       },
//     }),
//     getDelayReqPromise(),
//   ])

//   dispatch(storeQuestionsData((res[0] as AxiosResponse).data))

//   return res[0]
// }
