import { Action, ActionName, PageState } from 'client/utils'

const { SetPageState } = ActionName

export default (state = {} as PageState, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetPageState:
      return {
        ...state,
        [payload.pageConfig.pageKey]: {
          ...state[payload.pageConfig.pageKey],
          ...payload.pageConfig.config,
        },
      }
    default:
      return state
  }
}
