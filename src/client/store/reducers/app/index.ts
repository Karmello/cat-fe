import { TAction, ActionName } from 'utils/index'

export default (state = {}, action: TAction) => {
  //
  const { type, payload } = action

  switch (type) {
    //
    case ActionName.SwitchPage:
      return {
        ...state,
        currentPageKey: payload,
      }
    //
    case ActionName.ToggleLoading:
      return {
        ...state,
        isLoading: payload,
      }
    //
    case ActionName.ToggleNoAccessModal:
      return {
        ...state,
        showNoAccessModal: payload,
      }
    //
    case ActionName.SetAppModalQuestionId:
      return {
        ...state,
        appModalQuestionId: payload,
      }
    //
    case ActionName.ToggleSnackBar:
      return {
        ...state,
        snackBar: payload,
      }
    //
    default:
      return state
  }
}
