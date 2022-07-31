import { AxiosResponse } from 'axios'

import { ApiUrlPath, AppError, AccountStatus } from 'atw-shared/utils'
import { TCreateQuestionFormValues, ModalName } from 'client/utils'
import { getStore } from 'client/store'
import { storeQuestionData, toggleModal } from 'client/store/actions'
import { api } from 'client/http'

export default (formValues: TCreateQuestionFormValues): Promise<unknown> =>
  new Promise((resolve, reject) => {
    //
    const { dispatch, getState } = getStore()
    const { app, environment } = getState()

    // account status check
    if (app.currentAccountStatus !== AccountStatus.PAID) {
      dispatch(toggleModal(ModalName.NoAccessModal, true))
      return reject(AppError.IllegalAction)
    }

    api.post(environment.API_PATH + ApiUrlPath.Question, formValues).then(
      res => {
        // storing new data
        dispatch(storeQuestionData((res as AxiosResponse).data))
        dispatch(toggleModal(ModalName.QuestionModal, true, res.data._id))
        resolve(res)
      },
      err => reject(err)
    )
  })
