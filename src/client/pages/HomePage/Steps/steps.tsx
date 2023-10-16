import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { useAppContext, usePage } from 'client/hooks'

import {
  AppButton,
  AppParagraph,
  AppHeader,
  AppDividedLayout,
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
      <AppDividedLayout border>
        <div>
          <AppHeader
            text={t('homePage.steps.browse.title')}
            iconName="search"
            decoration="underlined"
            size="large"
          />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.browse.description')} />
          <AppDivider />
          <AppButton
            variant="primary"
            text={t('homePage.latestSurveys.button')}
            onClick={onLatestSurveysClick}
            fullWidth
          />
        </div>
        <div>
          <AppHeader
            text={t('homePage.steps.answer.title')}
            iconName="checked"
            decoration="underlined"
            size="large"
          />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.answer.description')} />
        </div>
        <div>
          <AppHeader
            text={t('homePage.steps.create.title')}
            iconName="write"
            decoration="underlined"
            size="large"
          />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.create.description')} />
          <AppDivider />
          <AppButton
            variant="primary"
            text={t('homePage.createNewQuestion.button')}
            onClick={onCreateNewQuestionClick}
            fullWidth
          />
        </div>
        <div>
          <AppHeader
            text={t('homePage.steps.share.title')}
            iconName="share"
            decoration="underlined"
            size="large"
          />
          <AppDivider size="small" />
          <AppParagraph text={t('homePage.steps.share.description')} />
        </div>
      </AppDividedLayout>
    </div>
  )
}

export default memo(Steps)
