import { Action, ActionName } from 'client/utils'

const { ToggleModal } = ActionName

export default (state = {}, action: Action) => {
  //
  const { type, payload } = action

  switch (type) {
    //
    case ToggleModal:
      return {
        ...state,
        [payload.name]: {
          open: payload.open,
          questionId: payload.questionId,
          questionNo: payload.questionNo,
        },
      }
    //
    default:
      return state
  }
}
