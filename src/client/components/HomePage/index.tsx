import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Divider, Header } from 'semantic-ui-react'
import { AxiosResponse } from 'axios'

import { readStats, readQuestionsRequest } from 'client/http/index'
import { storeStatsData, resetQuestionsData } from 'client/store/actions'
import { QuestionsList } from 'client/components/index'
import { useStoreData } from 'client/hooks'

import Steps from './steps'
import Stats from './stats'
import dict from 'dictionary/index'

const HomePage = () => {
  //
  const {
    remoteData: { stats, questions },
  } = useStoreData()

  const [isLoading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  useEffect(() => {
    readStats().then((res: AxiosResponse) => {
      dispatch(storeStatsData(res.data))
      if (res.data.count.answers > 0) {
        setLoading(true)
        readQuestionsRequest().then(
          () => setLoading(false),
          () => setLoading(false)
        )
      }
    })
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [])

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
}

export default HomePage
