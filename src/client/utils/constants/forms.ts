import { Filter, SortBy } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'
import dict from 'client/dictionary'

export const SORT_OPTIONS = {
  [SortBy.DateCreated]: {
    value: SortBy.DateCreated,
    label: dict.browseQuestionsPage.fields.sort.dateCreated,
  },
  [SortBy.MostPopular]: {
    value: SortBy.MostPopular,
    label: dict.browseQuestionsPage.fields.sort.mostPopular,
  },
  [SortBy.DateAnswered]: {
    value: SortBy.DateAnswered,
    label: dict.browseQuestionsPage.fields.sort.dateAnswered,
  },
}

export const BROWSE_QUESTIONS_FORM_CONFIG = [
  {
    filter: Filter.NotAnswered,
    label: dict.browseQuestionsPage.fields.filter.notAnswered,
    icon: APP_ICONS.notAnswered,
    sortOptions: [],
  },
  {
    filter: Filter.Answered,
    label: dict.browseQuestionsPage.fields.filter.answered,
    icon: APP_ICONS.answered,
    sortOptions: [],
  },
  {
    filter: Filter.Created,
    label: dict.browseQuestionsPage.fields.filter.created,
    icon: APP_ICONS.created,
    sortOptions: [SortBy.DateCreated, SortBy.MostPopular],
  },
  {
    filter: Filter.Followed,
    label: dict.browseQuestionsPage.fields.filter.followed,
    icon: APP_ICONS.followed,
    sortOptions: [],
  },
  {
    filter: Filter.All,
    sortOptions: [],
  },
]
