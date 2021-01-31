import { AxiosResponse } from 'axios'

import { ApiUrlPath } from 'shared/utils/index'
import { TCreateQuestionFormValues, ModalName } from 'utils/index'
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
    await api.post(environment.API_PATH + ApiUrlPath.CreateQuestion, formValues).then(
      res => {
        // storing new data
        dispatch(storeNewQuestionData((res as AxiosResponse).data))
        dispatch(toggleModal(ModalName.QuestionModal, true, res.data._id))
        resolve(res)
      },
      err => reject(err)
    )
  })
}
