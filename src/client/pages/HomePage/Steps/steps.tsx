import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { AppButton, AppParagraph, AppHeader } from 'client/ui-building-blocks'
import { useAppContext, usePage } from 'client/hooks'

import styles from './steps.module.scss'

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
    <div className={styles.container} data-testid="home-steps">
      <div className={styles.cellContent}>
        <AppHeader text={t('homePage.steps.browse.title')} iconName="search" underlined />
        <AppParagraph text={t('homePage.steps.browse.description')} />
        <AppButton
          variant="primary"
          text={t('homePage.latestSurveys.button')}
          onClick={onLatestSurveysClick}
          centered
          fullWidth
        />
      </div>
      <div className={styles.cellContent}>
        <AppHeader
          text={t('homePage.steps.answer.title')}
          iconName="checked"
          underlined
        />
        <AppParagraph text={t('homePage.steps.answer.description')} />
      </div>
      <div className={styles.cellContent}>
        <AppHeader text={t('homePage.steps.create.title')} iconName="write" underlined />
        <AppParagraph text={t('homePage.steps.create.description')} />
        <AppButton
          variant="primary"
          text={t('homePage.createNewQuestion.button')}
          onClick={onCreateNewQuestionClick}
          centered
          fullWidth
        />
      </div>
      <div className={styles.cellContent}>
        <AppHeader text={t('homePage.steps.share.title')} iconName="share" underlined />
        <AppParagraph text={t('homePage.steps.share.description')} />
      </div>
    </div>
  )
}

export default memo(Steps)
