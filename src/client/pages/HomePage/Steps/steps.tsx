import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { useAppContext, usePage } from 'client/hooks'

import {
  AppButton,
  AppParagraph,
  AppSectionLayout,
  AppSegment,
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
        <AppSegment
          headerText={t('homePage.steps.browse.title')}
          headerIconName="search"
          headerSize="large"
          headerMarginBottom="xsmall"
          marginBottom={false}
        >
          <AppParagraph text={t('homePage.steps.browse.description')} marginBottom />
          <AppButton
            text={t('homePage.latestSurveys.button')}
            onClick={onLatestSurveysClick}
            position="center"
          />
        </AppSegment>
        <AppSegment
          headerText={t('homePage.steps.answer.title')}
          headerIconName="checked"
          headerSize="large"
          headerMarginBottom="xsmall"
          marginBottom={false}
        >
          <AppParagraph text={t('homePage.steps.answer.description')} />
        </AppSegment>
      </AppSectionLayout>
      <AppSectionLayout>
        <AppSegment
          headerText={t('homePage.steps.create.title')}
          headerIconName="write"
          headerSize="large"
          headerMarginBottom="xsmall"
          marginBottom={false}
        >
          <AppParagraph text={t('homePage.steps.create.description')} marginBottom />
          <AppButton
            text={t('homePage.createNewQuestion.button')}
            onClick={onCreateNewQuestionClick}
            position="center"
          />
        </AppSegment>
        <AppSegment
          headerText={t('homePage.steps.share.title')}
          headerIconName="share"
          headerSize="large"
          headerMarginBottom="xsmall"
          marginBottom={false}
        >
          <AppParagraph text={t('homePage.steps.share.description')} />
        </AppSegment>
      </AppSectionLayout>
    </div>
  )
}

export default memo(Steps)
