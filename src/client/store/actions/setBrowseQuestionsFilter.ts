import { Filter } from 'atw-shared/utils'
import { ActionName } from 'client/utils'

export default (filter: Filter) => ({
  type: ActionName.SetBrowseQuestionsFilter,
  payload: filter,
})
