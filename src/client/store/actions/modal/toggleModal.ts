import { ActionName, ModalName } from 'client/utils'

export default (
  name: ModalName,
  open: boolean,
  questionId?: string,
  questionNo?: number
) => ({
  type: ActionName.ToggleModal,
  payload: { name, open, questionId, questionNo },
})
