import { TAction, ActionName } from 'utils/index'

const {
  SwitchPage,
  ToggleLoading,
  ToggleNoAccessModal,
  SetCurrentQuestionId,
  ToggleSnackBar,
  SetError,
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
    case ToggleNoAccessModal:
      return {
        ...state,
        showNoAccessModal: payload,
      }
    //
    case SetCurrentQuestionId:
      return {
        ...state,
        currentQuestionId: payload,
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
    default:
      return state
  }
}
