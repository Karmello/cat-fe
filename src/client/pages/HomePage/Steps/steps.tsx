import { memo } from 'react'
import { useTranslation } from 'react-i18next'

import { Filter } from 'atw-shared/utils'
import { Header, Icon } from 'client/semantic-imports'
import { AppButton } from 'client/ui-building-blocks'
import { useAppContext, usePage } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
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
        <Header
          as="h4"
          content={t('homePage.steps.browse.title')}
          icon={<Icon name="search" className={globalStyles.icon} />}
        />
        <p>{t('homePage.steps.browse.description')}</p>
        <div className={globalStyles.centered}>
          <AppButton
            variant="primary"
            text={t('homePage.latestSurveys.button')}
            onClick={onLatestSurveysClick}
          />
        </div>
      </div>
      <div className={styles.cellContent}>
        <Header
          as="h4"
          content={t('homePage.steps.answer.title')}
          icon={<Icon name="checkmark" className={globalStyles.icon} />}
        />
        <p>{t('homePage.steps.answer.description')}</p>
      </div>
      <div className={styles.cellContent}>
        <Header
          as="h4"
          content={t('homePage.steps.create.title')}
          icon={<Icon name="write" className={globalStyles.icon} />}
        />
        <p>{t('homePage.steps.create.description')}</p>
        <div className={globalStyles.centered}>
          <AppButton
            variant="primary"
            text={t('homePage.createNewQuestion.button')}
            onClick={onCreateNewQuestionClick}
          />
        </div>
      </div>
      <div className={styles.cellContent}>
        <Header
          as="h4"
          content={t('homePage.steps.share.title')}
          icon={<Icon name="share square" className={globalStyles.icon} />}
        />
        <p>{t('homePage.steps.share.description')}</p>
      </div>
    </div>
  )
}

export default memo(Steps)
