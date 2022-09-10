import { Filter } from 'atw-shared/utils'

type Page = {
  browseQuestionsFilter?: Filter
  browseQuestionsUserFilter?: {
    id: string
    username: string
  } | null
  settingsTabNo?: number
}

export default Page
