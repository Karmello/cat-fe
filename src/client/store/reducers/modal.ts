import { Action, ActionName, ModalState } from 'client/utils'

const { ToggleModal } = ActionName

export default (state = {} as ModalState, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case ToggleModal:
      return {
        ...state,
        [payload.modalConfig.name]: payload.modalConfig,
      }
    default:
      return state
  }
}
