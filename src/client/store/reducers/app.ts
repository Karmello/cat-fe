import { Action, ActionName, AppState } from 'client/utils'

const { ToggleSnackBar, SetAccountStatus } = ActionName

export default (state = {} as AppState, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case ToggleSnackBar:
      return {
        ...state,
        snackBar: payload.snackBarConfig,
      }
    case SetAccountStatus:
      return {
        ...state,
        accountStatus: payload.accountStatus,
      }
    default:
      return state
  }
}
