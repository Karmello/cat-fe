import { Filter, SortBy } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'
import i18n from 'client/dictionary/i18n'

const { t } = i18n

export const SORT_OPTIONS = {
  [SortBy.DateCreated]: {
    value: SortBy.DateCreated,
    label: t('browseQuestionsPage.fields.sort.dateCreated'),
  },
  [SortBy.MostPopular]: {
    value: SortBy.MostPopular,
    label: t('browseQuestionsPage.fields.sort.mostPopular'),
  },
  [SortBy.DateAnswered]: {
    value: SortBy.DateAnswered,
    label: t('browseQuestionsPage.fields.sort.dateAnswered'),
  },
}

export const FORM_CONFIG = [
  {
    filter: Filter.NotAnswered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.NotAnswered
    ],
    icon: APP_ICONS.notAnswered,
    sortOptions: [],
  },
  {
    filter: Filter.Answered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Answered
    ],
    icon: APP_ICONS.answered,
    sortOptions: [],
  },
  {
    filter: Filter.Created,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Created
    ],
    icon: APP_ICONS.created,
    sortOptions: [SortBy.DateCreated, SortBy.MostPopular],
  },
  {
    filter: Filter.Followed,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Followed
    ],
    icon: APP_ICONS.followed,
    sortOptions: [],
  },
  {
    filter: Filter.All,
    sortOptions: [],
  },
]
