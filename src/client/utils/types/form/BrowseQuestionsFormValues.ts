import { Filter } from 'atw-shared/utils'

type BrowseQuestionsFormValues = {
  userFilter?: {
    _id: string
    username: string
  }
  filter?: Filter
  search?: string
}

export default BrowseQuestionsFormValues
