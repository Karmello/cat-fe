import { TAction, ActionName } from 'utils/index'

const { StoreAuthToken } = ActionName

export default (state = {}, action: TAction) => {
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
