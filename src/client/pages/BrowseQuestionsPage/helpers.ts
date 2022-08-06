import { Filter, SortBy } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'

export const getSortOptions = t => {
  return {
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
}

export const getFormConfig = t => {
  return [
    {
      filter: Filter.NotAnswered,
      label: t('browseQuestionsPage.fields.filter.notAnswered'),
      icon: APP_ICONS.notAnswered,
      sortOptions: [],
    },
    {
      filter: Filter.Answered,
      label: t('browseQuestionsPage.fields.filter.answered'),
      icon: APP_ICONS.answered,
      sortOptions: [],
    },
    {
      filter: Filter.Created,
      label: t('browseQuestionsPage.fields.filter.created'),
      icon: APP_ICONS.created,
      sortOptions: [SortBy.DateCreated, SortBy.MostPopular],
    },
    {
      filter: Filter.Followed,
      label: t('browseQuestionsPage.fields.filter.followed'),
      icon: APP_ICONS.followed,
      sortOptions: [],
    },
    {
      filter: Filter.All,
      sortOptions: [],
    },
  ]
}
