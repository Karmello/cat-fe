import { ActionName } from 'utils/index'

export default (tabNo: number) => ({
  type: ActionName.SwitchSettingsPageTab,
  payload: tabNo,
})
