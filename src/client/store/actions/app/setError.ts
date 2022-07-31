import { AppError } from 'shared/utils'
import { ActionName } from 'utils'

export default (error: AppError) => ({
  type: ActionName.SetError,
  payload: error,
})
