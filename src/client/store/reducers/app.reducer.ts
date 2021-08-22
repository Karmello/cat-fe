import { TAction, ActionName } from 'utils/index'

const {
  SwitchPage,
  ToggleLoading,
  ToggleMakingRequest,
  ToggleSnackBar,
  SetError,
  SetCurrentAccountStatus,
} = ActionName

export default (state = {}, action: TAction) => {
  //
  const { type, payload } = action

  switch (type) {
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
    case ToggleMakingRequest:
      return {
        ...state,
        isMakingRequest: payload,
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
