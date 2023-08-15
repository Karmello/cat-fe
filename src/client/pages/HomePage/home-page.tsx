import { useCallback, useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Divider, Button } from 'semantic-ui-react'

import { Filter, ApiUrlPath } from 'atw-shared/utils'
import { PageKey, State } from 'client/utils'
import { QuestionsList } from 'client/components'
import { displaySnackBar } from 'client/services'
import { useGetStats, useGetTopQuestions } from 'client/api'
import { setPageState } from 'client/store/actions'
import { usePage } from 'client/hooks'

import Steps from './Steps/steps'
import Stats from './Stats/stats'
import UsersList from './UsersList/users-list'

import globalStyles from 'src/client/styles/globals.module.scss'

const HomePage = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const { navigateTo } = usePage()
  const queryClient = useQueryClient()

  const stats = useGetStats()

  const topQuestions = useGetTopQuestions({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const { API_PATH } = useSelector((state: State) => state.environment)
  const authUser = useSelector((state: State) => state.api.user)

  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL.open
  )

  useEffect(() => {
    if (isQuestionModalOpen) {
      queryClient.cancelQueries([API_PATH + ApiUrlPath.GetQuestions, Filter.Top])
    }
  }, [isQuestionModalOpen, API_PATH, queryClient])

  const onLatestSurveysClick = useCallback(() => {
    dispatch(
      setPageState(PageKey.BrowseQuestionsPage, {
        tab: authUser ? Filter.NotAnswered : Filter.All,
        user: authUser
          ? {
              id: authUser._id.toString(),
              username: authUser.username,
            }
          : null,
        pageNo: 1,
      })
    )
    navigateTo({ path: '/browse', blockIfReqOn: true })
  }, [dispatch, navigateTo, authUser])

  return useMemo(() => {
    return (
      <>
        <Steps />
        <Divider hidden section />
        <Stats stats={stats.data} />
        <Divider hidden section />
        <div className={globalStyles.centered}>
          <Button
            className={globalStyles.primaryBtn}
            content={t('homePage.latestSurveys.button')}
            onClick={onLatestSurveysClick}
          />
        </div>
        <Divider hidden section />
        <Divider hidden section />
        <UsersList />
        <Divider hidden />
        <QuestionsList
          isLoading={topQuestions.isFetching}
          data={topQuestions.data?.data}
          title={t('homePage.topQuestions.header')}
        />
        <Divider hidden section />
      </>
    )
  }, [stats.data, topQuestions.data, topQuestions.isFetching, t, onLatestSurveysClick])
}

export default HomePage
