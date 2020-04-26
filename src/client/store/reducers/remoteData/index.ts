import { TAction, ActionName } from 'utils/index'

export default (state = {}, action: TAction) => {
  switch (action.type) {
    //
    case ActionName.storeFreshQuestion:
      return {
        ...state,
        freshQuestion: action.payload,
      }
    //
    case ActionName.StoreQuestions:
      return {
        ...state,
        questions: action.payload,
      }
    //
    default:
      return state
  }
}
