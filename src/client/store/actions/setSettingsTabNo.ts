import { Filter } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (no: number) => ({
  type: ActionName.SetSettingsTabNo,
  payload: no,
})
