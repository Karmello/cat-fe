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
    default:
      return state
  }
}
