import { Action, ActionName } from 'client/utils'

const { SetPage, ToggleSnackBar, SetAccountStatus } = ActionName

export default (state = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetPage:
      return {
        ...state,
        currentPageKey: payload,
      }
    case ToggleSnackBar:
      return {
        ...state,
        snackBar: payload,
      }
    case SetAccountStatus:
      return {
        ...state,
        currentAccountStatus: payload,
      }
    default:
      return state
  }
}
