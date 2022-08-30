import { Action, ActionName } from 'client/utils'

const { SetAuthToken } = ActionName

export default (state = {}, action: Action) => {
  switch (action.type) {
    case SetAuthToken:
      return {
        ...state,
        authToken: action.payload,
      }

    default:
      return state
  }
}
