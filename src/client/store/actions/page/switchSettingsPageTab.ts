import { ActionName } from 'utils'

export default (tabNo: number) => ({
  type: ActionName.SwitchSettingsPageTab,
  payload: tabNo,
})
