import { T_Action, ActionName } from 'utils/index'

export default (state = {}, action: T_Action) => {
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
