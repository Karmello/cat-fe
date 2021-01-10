import { ActionName, PageError } from 'utils/index'

export default (error: PageError) => ({
  type: ActionName.SetError,
  payload: error,
})
