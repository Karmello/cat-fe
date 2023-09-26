import { useCallback, useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { Segment, Divider, Button } from 'client/semantic-imports'

import { Filter, ApiUrlPath, READ_TOP_QUESTIONS_MAX } from 'atw-shared/utils'
import { QuestionsList } from 'client/components'
import { displaySnackBar } from 'client/services'
import { useGetStats, useGetTopQuestions } from 'client/api'
import { usePage, useAppContext, useModalDialogContext } from 'client/hooks'

import Steps from './Steps/steps'
import Stats from './Stats/stats'
import UsersList from './UsersList/users-list'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './home-page.module.scss'

const API_PATH = process.env.API_PATH

const HomePage = () => {
  const { t } = useTranslation()
  const { navigateTo } = usePage()
  const queryClient = useQueryClient()
  const { setBrowseQuestionsPageState, authUser } = useAppContext()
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

  const onLatestSurveysClick = useCallback(() => {
    setBrowseQuestionsPageState(state => ({
      ...state,
      tabKey: authUser ? Filter.NotAnswered : Filter.All,
      user: authUser || null,
      pageNo: 1,
    }))
    navigateTo({ path: '/browse' })
  }, [navigateTo, authUser, setBrowseQuestionsPageState])

  const onGoToAuthPageClick = useCallback(() => {
    navigateTo({ path: '/auth' })
  }, [navigateTo])

  const onCreateNewQuestionClick = useCallback(() => {
    navigateTo({ path: '/create' })
  }, [navigateTo])

  return useMemo(() => {
    return (
      <div className={styles.homePage}>
        <Segment basic>
          <Steps />
          <Divider hidden section />
          <Stats stats={stats.data} />
          <Divider hidden section />
          <div className={globalStyles.centered}>
            {authUser ? (
              <Button
                className={globalStyles.primaryBtn}
                content={t('homePage.latestSurveys.button')}
                onClick={onLatestSurveysClick}
              />
            ) : (
              <Button
                className={globalStyles.primaryBtn}
                content={t('homePage.goToAuthPage.button')}
                onClick={onGoToAuthPageClick}
              />
            )}
          </div>
          <Divider hidden />
          <UsersList />
          {authUser ? (
            <>
              <div className={globalStyles.centered}>
                <Button
                  className={globalStyles.primaryBtn}
                  content={t('homePage.createNewQuestion.button')}
                  onClick={onCreateNewQuestionClick}
                />
              </div>
              <Divider hidden />
            </>
          ) : null}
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
  }, [
    stats.data,
    topQuestions.data,
    topQuestions.isLoading,
    topQuestions.isFetching,
    t,
    onLatestSurveysClick,
    onGoToAuthPageClick,
    onCreateNewQuestionClick,
    authUser,
  ])
}

export default HomePage
