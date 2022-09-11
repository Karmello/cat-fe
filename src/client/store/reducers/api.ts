import { Action, ActionName, ApiState } from 'client/utils'

const { SetUser, SetNewQuestion } = ActionName

export default (state = {} as ApiState, action: Action) => {
  const { payload } = action

  switch (action.type) {
    case SetUser:
      return {
        ...state,
        user: payload.user,
      }
    case SetNewQuestion:
      return {
        ...state,
        newQuestion: payload.question,
      }
    default:
      return state
  }
}
