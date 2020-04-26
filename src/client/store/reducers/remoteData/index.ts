import { TAction, ActionName } from 'utils/index'

export default (state = {}, action: TAction) => {
  switch (action.type) {
    //
    case ActionName.storeFreshQuestionData:
      return {
        ...state,
        freshQuestion: action.payload,
      }
    //
    case ActionName.StoreQuestionsData:
      return {
        ...state,
        questions: action.payload,
      }
    //
    case ActionName.ResetQuestionsData:
      return {
        ...state,
        questions: {
          count: 0,
          data: [],
        },
      }
    //
    default:
      return state
  }
}
