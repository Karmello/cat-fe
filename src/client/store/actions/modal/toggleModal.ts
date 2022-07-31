import { ActionName, ModalName } from 'utils'

export default (name: ModalName, open: boolean, questionId?: string, questionNo?: number) => ({
  type: ActionName.ToggleModal,
  payload: { name, open, questionId, questionNo },
})
