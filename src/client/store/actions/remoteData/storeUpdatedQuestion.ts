import { IQuestion } from 'shared/utils/index'
import { ActionName, PageKey } from 'utils/index'

export default (data: IQuestion, currentPageKey: PageKey) => ({
  type: ActionName.StoreUpdatedQuestion,
  payload: {
    data,
    currentPageKey,
  },
})
