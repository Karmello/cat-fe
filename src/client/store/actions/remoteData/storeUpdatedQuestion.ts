import { IQuestion } from 'shared/utils/index'
import { ActionName } from 'utils/index'

export default (data: IQuestion) => ({
  type: ActionName.StoreUpdatedQuestion,
  payload: data,
})
