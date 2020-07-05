import { AxiosResponse } from 'axios'

import { IQuestion, ApiUrlPath } from 'shared/utils/index'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeFreshQuestionData } from 'client/store/actions'
import { TExistingQuestionFormValues } from 'utils/index'
import { api } from 'client/http/index'

export default async (
  inputData: IQuestion,
  formValues: TExistingQuestionFormValues
): Promise<any> => {
  //
  const { dispatch, getState } = getStore()
  const { API_URL } = getState().environment
  const selectedIndexes = []

  if (inputData.options.multipleChoice) {
    formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
  } else {
    selectedIndexes.push(Number(formValues.answer))
  }

  const res = await Promise.all([
    api.put(API_URL + ApiUrlPath.UpdateQuestion, selectedIndexes, {
      params: {
        questionId: inputData._id,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeFreshQuestionData((res[0] as AxiosResponse).data))

  return res[0]
}
