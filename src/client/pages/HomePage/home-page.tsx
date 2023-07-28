import { useEffect, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Divider } from 'semantic-ui-react'

import { Filter, ApiUrlPath } from 'atw-shared/utils'
import { State } from 'client/utils'
import { QuestionsList } from 'client/components'
import { useSnackBar } from 'client/hooks'
import { useGetStats, useGetTopQuestions } from 'client/api'

import Steps from './Steps/steps'
import Stats from './Stats/stats'
import UsersList from './UsersList/users-list'

const HomePage = () => {
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
  const queryClient = useQueryClient()

  const stats = useGetStats()

  const topQuestions = useGetTopQuestions({
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const isQuestionModalOpen = useSelector(
    (state: State) => state.modal.QUESTION_MODAL.open
  )
  const { API_PATH } = useSelector((state: State) => state.environment)

  useEffect(() => {
    if (isQuestionModalOpen) {
      queryClient.cancelQueries([API_PATH + ApiUrlPath.Questions, Filter.Top])
    }
  }, [isQuestionModalOpen, API_PATH, queryClient])

  return useMemo(() => {
    return (
      <>
        <Steps />
        <Divider hidden section />
        <Stats isLoading={stats.isFetching} stats={stats.data} />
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
  }, [stats.data, stats.isFetching, topQuestions.data, topQuestions.isFetching, t])
}

export default HomePage
