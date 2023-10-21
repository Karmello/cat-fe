import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { useAppContext, usePage } from 'client/hooks'

import {
  AppButton,
  AppParagraph,
  AppHeader,
  AppSectionLayout,
  AppDivider,
} from 'client/ui-building-blocks'

const Steps = () => {
  const { t } = useTranslation()

  const { setBrowseQuestionsPageState, authUser } = useAppContext()
  const { navigateTo } = usePage()

  const onLatestSurveysClick = () => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      tabKey: authUser ? Filter.NotAnswered : Filter.All,
      user: authUser || null,
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }

  const onCreateNewQuestionClick = () => {
    navigateTo({ path: '/create' })
  }

  return (
    <div data-testid="home-steps">
      <AppSectionLayout>
        <div>
          <AppHeader
            text={t('homePage.steps.browse.title')}
            iconName="search"
            size="large"
          />
          <AppDivider size="small" border />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.browse.description')} />
          <AppDivider />
          <AppButton
            text={t('homePage.latestSurveys.button')}
            onClick={onLatestSurveysClick}
            centered
          />
        </div>
        <div>
          <AppHeader
            text={t('homePage.steps.answer.title')}
            iconName="checked"
            size="large"
          />
          <AppDivider size="small" border />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.answer.description')} />
        </div>
        <div>
          <AppHeader
            text={t('homePage.steps.create.title')}
            iconName="write"
            size="large"
          />
          <AppDivider size="small" border />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.create.description')} />
          <AppDivider />
          <AppButton
            text={t('homePage.createNewQuestion.button')}
            onClick={onCreateNewQuestionClick}
            centered
          />
        </div>
        <div>
          <AppHeader
            text={t('homePage.steps.share.title')}
            iconName="share"
            size="large"
          />
          <AppDivider size="small" border />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.share.description')} />
        </div>
      </AppSectionLayout>
    </div>
  )
}

export default memo(Steps)
