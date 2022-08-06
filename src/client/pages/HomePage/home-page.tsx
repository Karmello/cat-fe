import { useEffect, useState, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Divider, Header } from 'semantic-ui-react'

import { readQuestionsRequest } from 'client/http'
import { storeStatsData, resetQuestionsData } from 'client/store/actions'
import { QuestionsList } from 'client/components'
import { useStoreData, useGetStats } from 'client/hooks'

import Steps from './steps'
import Stats from './stats'

const HomePage = () => {
  const { t } = useTranslation()

  const {
    api: { questions },
  } = useStoreData()

  const [isLoading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  const stats = useGetStats()

  useEffect(() => {
    if (stats.data) {
      dispatch(storeStatsData(stats.data))
      if (stats.data.count.answers > 0) {
        setLoading(true)
        readQuestionsRequest().then(
          () => setLoading(false),
          () => setLoading(false)
        )
      }
    }
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [stats.data])

  return useMemo(() => {
    return (
      <>
        <Steps />
        <Divider hidden section />
        <Stats stats={stats.data} />
        <Divider hidden section />
        <Divider hidden section />
        {questions.data.length > 0 && (
          <Header as="h4" color="blue">
            {t('homePage.topQuestions.header')}
          </Header>
        )}
        <QuestionsList isLoading={isLoading} />
        <Divider hidden section />
      </>
    )
  }, [stats.data, questions, isLoading])
}

export default HomePage
