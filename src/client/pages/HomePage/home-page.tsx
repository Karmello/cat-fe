import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'

import { Filter, ApiUrlPath, READ_TOP_QUESTIONS_MAX } from 'atw-shared/utils'
import { Segment, Divider } from 'client/semantic-imports'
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
      <div className={styles.homePage}>
        <Segment basic>
          <Divider />
          <div className={styles.flex}>
            <div className={styles.imageContainer}>
              <img
                src={getAssetUrl('logo.png')}
                alt="logo"
                width="173px"
                height="187px"
              />
            </div>
            <div className={styles.statsContainer}>
              <Stats stats={stats.data} />
            </div>
          </div>
          <Divider />
          <Divider hidden />
          <Steps />
          <Divider hidden section />
          <Divider hidden section />
          <UsersList />
          <QuestionsList
            questionsData={topQuestions.data}
            title={t('homePage.topQuestions.header')}
            isLoading={topQuestions.isLoading}
            isFetching={topQuestions.isFetching}
            pageSize={READ_TOP_QUESTIONS_MAX}
          />
          <Divider hidden section />
        </Segment>
      </div>
    )
  }, [stats.data, topQuestions.data, topQuestions.isLoading, topQuestions.isFetching, t])
}

export default HomePage
