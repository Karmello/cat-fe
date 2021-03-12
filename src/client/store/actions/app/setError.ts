import { AppError } from 'shared/utils/index'
import { ActionName } from 'utils/index'

export default (error: AppError) => ({
  type: ActionName.SetError,
  payload: error,
})
