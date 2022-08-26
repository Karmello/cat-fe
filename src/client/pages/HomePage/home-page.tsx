import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Header } from 'semantic-ui-react'

import { Filter, ApiUrlPath } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { storeStatsData } from 'client/store/actions'
import { QuestionsList } from 'client/components'
import { useGetStats, useGetTopQuestions, useStoreData } from 'client/hooks'
import { getQueryClient } from 'client/setup/render'

import Steps from './steps'
import Stats from './stats'

const HomePage = () => {
  const { environment, modal } = useStoreData()
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const stats = useGetStats()
  const topQuestions = useGetTopQuestions()
  const queryClient = getQueryClient()

  useEffect(() => {
    if (stats.data) {
      dispatch(storeStatsData(stats.data))
    }
  }, [stats.data])

  useEffect(() => {
    if (modal[ModalName.QuestionModal].open) {
      queryClient.cancelQueries([environment.API_PATH + ApiUrlPath.Questions, Filter.Top])
    }
  }, [modal[ModalName.QuestionModal].open])

  return useMemo(() => {
    return (
      <>
        <Steps />
        <Divider hidden section />
        <Stats isLoading={stats.isFetching} stats={stats.data} />
        <Divider hidden section />
        <Divider hidden section />
        <Header as="h4" color="blue">
          {t('homePage.topQuestions.header')}
        </Header>
        <QuestionsList
          isLoading={topQuestions.isFetching}
          data={topQuestions.data?.data}
        />
        <Divider hidden section />
      </>
    )
  }, [stats.data, stats.isFetching, topQuestions.data, topQuestions.isFetching])
}

export default HomePage
