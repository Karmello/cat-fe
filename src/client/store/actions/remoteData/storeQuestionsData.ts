import { IQuestion } from 'shared/utils/index'
import { ActionName } from 'utils/index'

type TRes = {
  count: number
  data: Array<IQuestion>
}

export default (res: TRes) => ({
  type: ActionName.StoreQuestionsData,
  payload: res,
})
