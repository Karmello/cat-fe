import { Action, ActionName, AppState } from 'client/utils'

const { SetAccountStatus } = ActionName

export default (state = {} as AppState, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetAccountStatus:
      return {
        ...state,
        accountStatus: payload.accountStatus,
      }
    default:
      return state
  }
}
