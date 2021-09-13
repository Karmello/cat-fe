import { AxiosResponse } from 'axios'

import { ApiUrlPath, AppError } from 'shared/utils/index'
import { TCreateQuestionFormValues, ModalName, AccountStatus } from 'utils/index'
import { getStore } from 'client/store/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'
import { api } from 'client/http/index'

export default (formValues: TCreateQuestionFormValues): Promise<any> =>
  new Promise(async (resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { app, environment } = getState()

    // account status check
    if (app.currentAccountStatus !== AccountStatus.PAID) {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
      return reject(AppError.IllegalAction)
    }

    await api.post(environment.API_PATH + ApiUrlPath.Question, formValues).then(
      res => {
        // storing new data
        dispatch(storeNewQuestionData((res as AxiosResponse).data))
        dispatch(toggleModal(ModalName.QuestionModal, true, res.data._id))
        resolve(res)
      },
      err => reject(err)
    )
  })
