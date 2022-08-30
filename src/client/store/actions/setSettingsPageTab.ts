import { ActionName } from 'client/utils'

export default (tabNo: number) => ({
  type: ActionName.SetSettingsPageTab,
  payload: tabNo,
})
