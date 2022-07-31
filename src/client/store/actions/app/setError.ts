import { AppError } from 'atw-shared'
import { ActionName } from 'utils'

export default (error: AppError) => ({
  type: ActionName.SetError,
  payload: error,
})
