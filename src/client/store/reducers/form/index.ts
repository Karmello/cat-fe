import { TAction, ActionName } from 'utils/index'

const { StoreFormState } = ActionName

export default (state = {}, action: TAction) => {
  //
  const { type, payload } = action

  switch (type) {
    //
    case StoreFormState:
      return {
        ...state,
        [payload.name]: payload.values,
      }
    //
    default:
      return state
  }
}
