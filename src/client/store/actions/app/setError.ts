import { AppError } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (error: AppError) => ({
  type: ActionName.SetError,
  payload: error,
})
