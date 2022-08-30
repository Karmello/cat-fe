import { Action, ActionName } from 'client/utils'

const { ToggleSnackBar, SetAccountStatus } = ActionName

export default (state = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case ToggleSnackBar:
      return {
        ...state,
        snackBar: payload,
      }
    case SetAccountStatus:
      return {
        ...state,
        accountStatus: payload,
      }
    default:
      return state
  }
}
