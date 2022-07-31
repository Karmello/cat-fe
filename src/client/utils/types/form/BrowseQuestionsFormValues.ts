import { Filter, SortBy } from 'atw-shared/utils'

type BrowseQuestionsFormValues = {
  userFilter?: {
    _id: string
    username: string
  }
  filter?: Filter
  sortBy?: SortBy
  keywords?: string
  keywordsMode?: string
}

export default BrowseQuestionsFormValues
