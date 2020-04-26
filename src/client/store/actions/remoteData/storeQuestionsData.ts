import { ActionName, TQuestionModel } from 'utils/index'

type TRes = {
  count: number
  data: Array<TQuestionModel>
}

export default (res: TRes) => ({
  type: ActionName.StoreQuestionsData,
  payload: res,
})
