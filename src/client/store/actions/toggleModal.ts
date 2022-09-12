import { ActionName, ModalName } from 'client/utils'

export default (
  name: ModalName,
  open: boolean,
  questionId?: string,
  questionNo?: number
) => ({
  type: ActionName.ToggleModal,
  payload: {
    modalConfig: { name, open, questionId, questionNo },
  },
})
