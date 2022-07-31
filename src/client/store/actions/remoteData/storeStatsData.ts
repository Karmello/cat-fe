import { IStats } from 'atw-shared'
import { ActionName } from 'utils'

export default (data: IStats) => ({
  type: ActionName.StoreStatsData,
  payload: data,
})
