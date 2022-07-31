import { TAction, ActionName, TForm } from 'client/utils'
import { formDefaultState } from 'client/helpers/store/getInitialState'

const { StoreFormState, ResetFormState } = ActionName

export default (state: TForm = {}, action: TAction) => {
  //
  const { type, payload } = action

  switch (type) {
    //
    case StoreFormState:
      return {
        ...state,
        [payload.name]: {
          ...state[payload.name],
          ...payload.values,
        },
      }
    //
    case ResetFormState:
      return {
        ...state,
        [payload.name]: formDefaultState[payload.name],
      }
    //
    default:
      return state
  }
}
