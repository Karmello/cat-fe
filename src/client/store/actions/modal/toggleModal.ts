import { ActionName, ModalName } from 'utils/index'

export default (name: ModalName, open: boolean, questionId?: string, questionNo?: number) => ({
  type: ActionName.ToggleModal,
  payload: { name, open, questionId, questionNo },
})
