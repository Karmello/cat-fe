import React, { useEffect, ChangeEvent } from 'react'
import { connect, useDispatch } from 'react-redux'
import values from 'lodash/values'

import {
  readQuestionsRequest,
  readTopQuestionsRequest,
  readOwnQuestionsRequest,
  readOwnAnsweredQuestionsRequest,
} from 'client/http'

import { toggleLoading, resetQuestionsData, setAppModalQuestionId } from 'client/store/actions'
import { TStore, TRemoteData } from 'utils/index'
import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { PageTabs, QuestionList } from 'client/components/index'
import dict from './dictionary'

type TProps = {
  remoteData: TRemoteData
  isLoading: boolean
  appModalQuestionId: string
}

const requestMethods = [
  readQuestionsRequest,
  readTopQuestionsRequest,
  readOwnQuestionsRequest,
  readOwnAnsweredQuestionsRequest,
]

let numOfPages = 0

const onRequestDone = (res, dispatch) => {
  numOfPages = Math.ceil(res.data.count / READ_QUESTIONS_MAX)
  dispatch(toggleLoading(false))
}

const BrowseQuestionsPage = ({ remoteData, isLoading, appModalQuestionId }: TProps) => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(resetQuestionsData())
    requestMethods[0](1).then(res => onRequestDone(res, dispatch))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onTabChange = (event: ChangeEvent<{}>, tabIndex: number) => {
    requestMethods[tabIndex](1).then(res => onRequestDone(res, dispatch))
  }

  const onPageChange = (pageNo: number, currentTabNum: number) => {
    requestMethods[currentTabNum - 1](pageNo).then(res => onRequestDone(res, dispatch))
  }

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))

  return (
    <div style={{ maxWidth: '700px' }}>
      <PageTabs
        tabs={Boolean(remoteData.user) ? values(dict.tabs) : values(dict.tabs).splice(0, 2)}
        numOfPages={numOfPages}
        showContent={Boolean(!isLoading || appModalQuestionId)}
        onTabChangeCb={onTabChange}
        onPageChangeCb={onPageChange}
      >
        <QuestionList remoteData={remoteData} onItemClick={onItemClick} />
      </PageTabs>
    </div>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
}))(BrowseQuestionsPage)
