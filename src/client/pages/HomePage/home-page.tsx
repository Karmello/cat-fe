import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Header } from 'semantic-ui-react'

import { storeStatsData } from 'client/store/actions'
import { QuestionsList } from 'client/components'
import { useGetStats, useGetTopQuestions } from 'client/hooks'

import Steps from './steps'
import Stats from './stats'

const HomePage = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const stats = useGetStats()
  const topQuestions = useGetTopQuestions()

  useEffect(() => {
    if (stats.data) {
      dispatch(storeStatsData(stats.data))
    }
  }, [stats.data])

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
