import { useEffect, useState, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Divider, Header } from 'semantic-ui-react'

import { readQuestionsRequest } from 'client/http'
import { storeStatsData, resetQuestionsData } from 'client/store/actions'
import { QuestionsList } from 'client/components'
import { useStoreData, useGetStats } from 'client/hooks'

import Steps from './steps'
import Stats from './stats'
import dict from 'client/dictionary'

const HomePage = () => {
  const {
    api: { questions },
  } = useStoreData()

  const [isLoading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  const { data: stats } = useGetStats()

  useEffect(() => {
    if (stats) {
      dispatch(storeStatsData(stats))
      if (stats.count.answers > 0) {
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
  }, [stats])

  return useMemo(() => {
    return (
      <>
        <Steps />
        <Divider hidden section />
        <Stats stats={stats} />
        <Divider hidden section />
        <Divider hidden section />
        {questions.data.length > 0 && (
          <Header as="h4" color="blue">
            {dict.homePage.topQuestions.header}
          </Header>
        )}
        <QuestionsList isLoading={isLoading} />
        <Divider hidden section />
      </>
    )
  }, [stats, questions, isLoading])
}

export default HomePage
