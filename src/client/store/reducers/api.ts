import { Action, ActionName, ApiData } from 'client/utils'

const { SetUser, SetNewQuestion } = ActionName

export const initialState = {
  user: null,
}

export default (state: ApiData = initialState, action: Action) => {
  const { payload } = action

  switch (action.type) {
    case SetUser:
      return {
        ...state,
        user: payload,
      }
    case SetNewQuestion:
      return {
        ...state,
        newQuestion: payload,
      }
    default:
      return state
  }
}
