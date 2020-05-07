import { TAction, ActionName } from 'utils/index'

export default (state = {}, action: TAction) => {
  switch (action.type) {
    //
    case ActionName.SwitchPage:
      return {
        ...state,
        currentPageKey: action.payload,
      }
    //
    case ActionName.ToggleLoading:
      return {
        ...state,
        isLoading: action.payload,
      }
    //
    case ActionName.ToggleNoAccessModal:
      return {
        ...state,
        showNoAccessModal: action.payload,
      }
    //
    case ActionName.SetAppModalQuestionId:
      return {
        ...state,
        appModalQuestionId: action.payload,
      }
    //
    case ActionName.SetError:
      return {
        ...state,
        error: true,
      }
    //
    default:
      return state
  }
}
