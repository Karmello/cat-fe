import { IStats } from 'shared/utils'
import { ActionName } from 'utils'

export default (data: IStats) => ({
  type: ActionName.StoreStatsData,
  payload: data,
})
