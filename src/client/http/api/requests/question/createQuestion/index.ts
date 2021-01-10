import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { TCreateQuestionFormValues, ModalName } from 'utils/index'
import { getDelayReqPromise } from 'client/helpers/index'
import { getStore } from 'client/store/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (formValues: TCreateQuestionFormValues): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { environment, remoteData } = getState()

  // checking if logged in
  if (!remoteData.user || !remoteData.user.active) {
    return dispatch(toggleModal(ModalName.NoAccessModal, true))
  }

  return new Promise(async (resolve, reject) => {
    await Promise.all([
      api.post(environment.API_PATH + ApiUrlPath.CreateQuestion, formValues),
      getDelayReqPromise(),
    ]).then(
      res => {
        // storing new data
        dispatch(storeNewQuestionData((res[0] as AxiosResponse).data))
        dispatch(toggleModal(ModalName.QuestionModal, true, res[0].data._id))
        resolve(res[0])
      },
      err => reject(err)
    )
  })
}
