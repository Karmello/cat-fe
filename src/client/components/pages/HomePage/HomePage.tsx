import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Divider, Header } from 'semantic-ui-react'
import { AxiosResponse } from 'axios'

import { IStats, IQuestion } from 'shared/utils/index'
import { TStore } from 'utils/index'
import { readStats, readQuestionsRequest } from 'client/http/index'
import { storeStatsData, resetQuestionsData } from 'client/store/actions'
import { QuestionsList } from 'client/components/index'

import Steps from './Steps/HomePageSteps'
import Stats from './Stats/HomePageStats'
import dict from 'dictionary/index'

type TProps = {
  stats: IStats
  questions: {
    count: number
    data: IQuestion[]
  }
}

const HomePage = ({ stats, questions }: TProps) => {
  //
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
      {questions.data.length > 0 && (
        <Header as="h4" color="blue">
          {dict.homePage.topQuestions.header}
        </Header>
      )}
      <QuestionsList questions={questions} isLoading={isLoading} hideNav />
      <Divider hidden section />
    </>
  )
}

export default connect((store: TStore) => ({
  stats: store.remoteData.stats,
  questions: store.remoteData.questions,
}))(HomePage)
