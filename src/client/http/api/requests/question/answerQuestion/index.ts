import { AxiosResponse } from 'axios'

import { IQuestion, ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeNewQuestionData } from 'client/store/actions'
import { TAnswerQuestionFormValues } from 'utils/index'
import { api } from 'client/http/index'

export default async (
  inputData: IQuestion,
  formValues: TAnswerQuestionFormValues
): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_PATH } = getState().environment
  const selectedIndexes = []

  if (inputData.options.multipleChoice) {
    formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
  } else {
    selectedIndexes.push(Number(formValues.answer))
  }

  const res = await Promise.all([
    api.put(API_PATH + ApiUrlPath.AnswerQuestion, selectedIndexes, {
      params: {
        questionId: inputData._id,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeNewQuestionData((res[0] as AxiosResponse).data))

  return res[0]
}
