import { IStats } from 'shared/utils/index'
import { ActionName } from 'utils/index'

export default (data: IStats) => ({
  type: ActionName.StoreStatsData,
  payload: data,
})
