import { TAction, ActionName } from 'utils/index'

export default (state = {}, action: TAction) => {
  switch (action.type) {
    //
    case ActionName.StoreQuestion:
      return {
        ...state,
        question: action.payload,
      }
    //
    default:
      return state
  }
}
