import { Filter, Sort } from 'atw-shared/utils'

type BrowseQuestionsFormValues = {
  userFilter?: {
    _id: string
    username: string
  }
  filter?: Filter
  sort?: Sort
  search?: string
}

export default BrowseQuestionsFormValues
