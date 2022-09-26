import { Filter } from 'atw-shared/utils'
import { APP_ICONS } from 'client/utils'
import i18n from 'client/dictionary/i18n'

const { t } = i18n

export const FORM_CONFIG = [
  {
    filter: Filter.NotAnswered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.NotAnswered
    ],
    icon: APP_ICONS.notAnswered,
  },
  {
    filter: Filter.Answered,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Answered
    ],
    icon: APP_ICONS.answered,
  },
  {
    filter: Filter.Created,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Created
    ],
    icon: APP_ICONS.created,
  },
  {
    filter: Filter.Followed,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Followed
    ],
    icon: APP_ICONS.followed,
  },
  {
    filter: Filter.Terminated,
    label: t('browseQuestionsPage.fields.filter', { returnObjects: true })[
      Filter.Terminated
    ],
    icon: APP_ICONS.terminate,
  },
  {
    filter: Filter.All,
    label: '',
    icon: null,
  },
]
