import { ActionName } from 'client/utils'

export default (tabNo: number) => ({
  type: ActionName.SwitchSettingsPageTab,
  payload: tabNo,
})
