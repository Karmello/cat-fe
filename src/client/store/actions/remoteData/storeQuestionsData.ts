import { IQuestion } from 'shared/utils/index'
import { ActionName } from 'utils/index'

type TData = {
  count: number
  data: IQuestion[]
}

export default (data: TData) => ({
  type: ActionName.StoreQuestionsData,
  payload: data,
})
