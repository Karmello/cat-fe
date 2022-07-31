import { IStats } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (data: IStats) => ({
  type: ActionName.StoreStatsData,
  payload: data,
})
