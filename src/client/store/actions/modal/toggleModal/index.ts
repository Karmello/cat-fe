import { ActionName, ModalName } from 'utils/index'

export default (name: ModalName, open: boolean, questionId?: string) => ({
  type: ActionName.ToggleModal,
  payload: { name, open, questionId },
})
