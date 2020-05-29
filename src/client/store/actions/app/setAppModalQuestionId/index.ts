import { ActionName } from 'utils/index'

export default (_id: string) => ({
  type: ActionName.SetAppModalQuestionId,
  payload: _id,
})
