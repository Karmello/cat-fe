import { Action, ActionName, Form } from 'client/utils'
import { formDefaultState } from 'client/store/getInitialState'

const { SetFormState, ResetFormState } = ActionName

export default (state: Form = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetFormState:
      return {
        ...state,
        [payload.name]: {
          ...state[payload.name],
          ...payload.values,
        },
      }
    case ResetFormState:
      return {
        ...state,
        [payload.name]: formDefaultState[payload.name] || {},
      }
    default:
      return state
  }
}
