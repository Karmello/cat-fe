import { TAction, ActionName } from 'client/utils'

const {
  SwitchPage,
  ToggleLoading,
  ToggleSnackBar,
  SetError,
  SetCurrentAccountStatus,
  ToggleMakingRequest,
} = ActionName

export default (state = {}, action: TAction) => {
  //
  const { type, payload } = action

  switch (type) {
    //
    case ToggleMakingRequest:
      return {
        ...state,
        isMakingRequest: payload,
      }
    //
    case SwitchPage:
      return {
        ...state,
        currentPageKey: payload,
      }
    //
    case ToggleLoading:
      return {
        ...state,
        isLoading: payload,
      }
    //
    case ToggleSnackBar:
      return {
        ...state,
        snackBar: payload,
      }
    //
    case SetError:
      return {
        ...state,
        error: payload,
      }
    //
    case SetCurrentAccountStatus:
      return {
        ...state,
        currentAccountStatus: payload,
      }
    //
    default:
      return state
  }
}
