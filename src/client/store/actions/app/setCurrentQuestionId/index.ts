import { ActionName } from 'utils/index'

export default (_id: string) => ({
  type: ActionName.SetCurrentQuestionId,
  payload: _id,
})
