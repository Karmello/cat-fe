import { Filter } from 'atw-shared/utils'
import { PageKey } from 'client/utils'

type Page = {
  [PageKey.BrowseQuestionsPage]: {
    tab: Filter
    user: {
      id: string
      username: string
    } | null
    pageNo: number
    search: string
  }
  [PageKey.SettingsPage]: {
    tabNo: number
  }
}

export default Page
