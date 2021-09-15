import { Filter, SortBy } from 'shared/utils/index'

type TBrowseQuestionsFormValues = {
  userFilter?: {
    _id: string
    username: string
  }
  filter?: Filter
  sortBy?: SortBy
  keywords?: string
  keywordsMode?: string
}

export default TBrowseQuestionsFormValues
