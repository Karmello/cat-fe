import { TAction, ActionName, PageKey } from 'client/utils'

const { SwitchSettingsPageTab } = ActionName

export default (state = {}, action: TAction) => {
  //
  const { type, payload } = action

  switch (type) {
    //
    case SwitchSettingsPageTab:
      return {
        ...state,
        [PageKey.SettingsPage]: {
          ...state[PageKey.SettingsPage],
          activeTabNo: payload,
        },
      }
    //
    default:
      return state
  }
}
