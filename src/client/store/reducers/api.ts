import { Action, ActionName, ApiState } from 'client/utils'

const { SetUser } = ActionName

export default (state = {} as ApiState, action: Action) => {
  const { payload } = action

  switch (action.type) {
    case SetUser:
      return {
        ...state,
        user: payload.user,
      }
    default:
      return state
  }
}
