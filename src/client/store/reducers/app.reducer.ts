import { Action, ActionName } from 'client/utils'

const { SwitchPage, ToggleSnackBar, SetError, SetCurrentAccountStatus } = ActionName

export default (state = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SwitchPage:
      return {
        ...state,
        currentPageKey: payload,
      }
    case ToggleSnackBar:
      return {
        ...state,
        snackBar: payload,
      }
    case SetError:
      return {
        ...state,
        error: payload,
      }
    case SetCurrentAccountStatus:
      return {
        ...state,
        currentAccountStatus: payload,
      }
    default:
      return state
  }
}
