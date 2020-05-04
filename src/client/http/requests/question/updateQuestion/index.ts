import { AxiosResponse } from 'axios'

import { IQuestion, ApiUrlPath } from 'shared/utils/index'
import axios from 'client/http'
import { getDelayReqPromise } from 'client/helpers'
import { getStore } from 'client/store'
import { storeFreshQuestionData } from 'client/store/actions'
import { TExistingQuestionFormValues } from 'utils/index'

export default async (
  inputData: IQuestion,
  formValues: TExistingQuestionFormValues
): Promise<any> => {
  //
  const { dispatch } = getStore()
  const selectedIndexes = []

  if (inputData.options.multipleChoice) {
    formValues.answers.forEach((answer, i) => answer.selected && selectedIndexes.push(i))
  } else {
    selectedIndexes.push(Number(formValues.answer))
  }

  const res = await Promise.all([
    axios.put(ApiUrlPath.UpdateQuestion, selectedIndexes, {
      params: {
        userId: '123412341234123412341234',
        questionId: inputData._id,
      },
    }),
    getDelayReqPromise(),
  ])

  dispatch(storeFreshQuestionData((res[0] as AxiosResponse).data))

  return res[0]
}
