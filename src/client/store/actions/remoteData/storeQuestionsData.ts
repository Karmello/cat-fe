import { IQuestion } from 'shared/utils/index'
import { ActionName, PageKey } from 'utils/index'

type TData = {
  count: number
  data: IQuestion[]
}

export default (data: TData, currentPageKey: PageKey) => ({
  type: ActionName.StoreQuestionsData,
  payload: {
    data,
    currentPageKey,
  },
})
