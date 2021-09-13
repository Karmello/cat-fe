import React, { useEffect, useState } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Divider, Header } from 'semantic-ui-react'

import { Filter } from 'shared/utils'
import { TStore, TOP_QUESTION_LIST_ITEM_SHOW_DELAY } from 'utils/index'
import { readStats, readQuestionsRequest } from 'client/http/index'
import { storeStatsData, resetQuestionsData } from 'client/store/actions'
import { QuestionsList } from 'client/components/index'

import Steps from './Steps/HomePageSteps'
import Stats from './Stats/HomePageStats'
import Info from './Info/HomePageInfo'
import dict from 'dictionary/index'

const HomePage = ({ stats, topQuestions }) => {
  //
  const [isLoading, setLoading] = useState<boolean>(false)
  const dispatch = useDispatch()

  useEffect(() => {
    readStats().then(res => {
      dispatch(storeStatsData(res.data))
      if (res.data.count.answers > 0) {
        setLoading(true)
        readQuestionsRequest({ filter: Filter.Top }).then(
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
      {topQuestions.data.length > 0 && (
        <Header as="h4" color="blue">
          {dict.homePage.topQuestions.header}
        </Header>
      )}
      <QuestionsList
        questions={topQuestions}
        isLoading={isLoading}
        animationDelay={TOP_QUESTION_LIST_ITEM_SHOW_DELAY}
      />
      <Divider hidden section />
      <Info />
      <Divider hidden section />
    </>
  )
}

export default connect((store: TStore) => ({
  stats: store.remoteData.stats,
  topQuestions: store.remoteData.topQuestions,
}))(HomePage)
