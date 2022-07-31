import { Action, ActionName } from 'client/utils'

const { StoreAuthToken } = ActionName

export default (state = {}, action: Action) => {
  switch (action.type) {
    //
    case StoreAuthToken:
      return {
        ...state,
        authToken: action.payload,
      }

    default:
      return state
  }
}
