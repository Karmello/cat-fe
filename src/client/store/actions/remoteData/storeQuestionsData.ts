import { IQuestion } from 'atw-shared/utils'
import { ActionName } from 'utils'

type TData = {
  count: number
  data: IQuestion[]
}

export default (data: TData) => ({
  type: ActionName.StoreQuestionsData,
  payload: data,
})
