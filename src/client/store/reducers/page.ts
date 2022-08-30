import { Action, ActionName, PageKey } from 'client/utils'

const { SetSettingsPageTab } = ActionName

export default (state = {}, action: Action) => {
  const { type, payload } = action

  switch (type) {
    case SetSettingsPageTab:
      return {
        ...state,
        [PageKey.SettingsPage]: {
          ...state[PageKey.SettingsPage],
          activeTabNo: payload,
        },
      }
    default:
      return state
  }
}
