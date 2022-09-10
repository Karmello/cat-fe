import { Action, ActionName, PageKey } from 'client/utils'

const { SetPageState } = ActionName

export default (state = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetPageState:
      return {
        ...state,
        [payload.pageKey]: {
          ...state[payload.pageKey],
          ...payload.config,
        },
      }
    default:
      return state
  }
}
