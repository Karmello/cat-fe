import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'

import { Filter, ApiUrlPath, READ_TOP_QUESTIONS_MAX } from 'atw-shared/utils'
import { AppDivider, AppImage } from 'client/ui-building-blocks'
import { QuestionsList } from 'client/components'
import { displaySnackBar, getAssetUrl } from 'client/services'
import { useGetStats, useGetTopQuestions } from 'client/api'
import { useModalDialogContext } from 'client/hooks'

import Steps from './Steps/steps'
import Stats from './Stats/stats'
import UsersList from './UsersList/users-list'

import styles from './home-page.module.scss'

const API_PATH = process.env.API_PATH

const HomePage = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const { showQuestionModal } = useModalDialogContext()

  const stats = useGetStats()

  const topQuestions = useGetTopQuestions({
    showQuestionModal,
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    if (showQuestionModal) {
      queryClient.cancelQueries([API_PATH + ApiUrlPath.GetQuestions, Filter.Top])
    }
  }, [showQuestionModal, queryClient])

  return useMemo(() => {
    return (
      <>
        <AppDivider />
        <div className={styles.logoStatsContainer}>
          <AppImage
            src={getAssetUrl('logo.png')}
            width="231px"
            height="250px"
            alt="logo"
          />
          <div className={styles.statsContainer}>
            <Stats stats={stats.data} />
          </div>
        </div>
        <AppDivider border size="large" />
        <Steps />
        <AppDivider size="extra_large" />
        <UsersList />
        <AppDivider />
        <QuestionsList
          questionsData={topQuestions.data}
          title={t('homePage.topQuestions.header')}
          isLoading={topQuestions.isLoading}
          isFetching={topQuestions.isFetching}
          pageSize={READ_TOP_QUESTIONS_MAX}
        />
        <AppDivider size="double_extra_large" />
      </>
    )
  }, [stats.data, topQuestions.data, topQuestions.isLoading, topQuestions.isFetching, t])
}

export default HomePage
