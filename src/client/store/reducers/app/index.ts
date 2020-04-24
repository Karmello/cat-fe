import { T_Action, ActionName } from 'utils/index'

export default (state = {}, action: T_Action) => {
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
