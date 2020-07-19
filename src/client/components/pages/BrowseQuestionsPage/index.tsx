import React, { useEffect, ChangeEvent } from 'react'
import { connect, useDispatch } from 'react-redux'
import values from 'lodash/values'

import {
  readQuestionsRequest,
  readTopQuestionsRequest,
  readOwnQuestionsRequest,
  readOwnAnsweredQuestionsRequest,
} from 'client/http'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TStore, TRemoteData } from 'utils/index'
import { toggleLoading, resetQuestionsData, setAppModalQuestionId } from 'client/store/actions'
import { Tabs, Pagination, QuestionList } from 'client/components/index'
import dict from './dictionary'

type TProps = {
  remoteData: TRemoteData
}

const requestMethods = [
  readQuestionsRequest,
  readTopQuestionsRequest,
  readOwnQuestionsRequest,
  readOwnAnsweredQuestionsRequest,
]

const BrowseQuestionsPage = ({ remoteData }: TProps) => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(resetQuestionsData())
    requestMethods[0](1).then(res => dispatch(toggleLoading(false)))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onTabChange = (event: ChangeEvent<{}>, tabIndex: number): Promise<any> =>
    requestMethods[tabIndex](1).then(res => dispatch(toggleLoading(false)))

  const onPageChange = (tabNumber: number) => (pageNo: number): Promise<any> =>
    requestMethods[tabNumber - 1](pageNo).then(res => dispatch(toggleLoading(false)))

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))

  const tabs = Boolean(remoteData.user) ? values(dict.tabs) : values(dict.tabs).splice(0, 2)

  return (
    <div style={{ maxWidth: '700px' }}>
      <Tabs tabs={tabs} onChange={onTabChange}>
        {currentTabNum => (
          <Pagination
            numOfPages={Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)}
            onChange={onPageChange(currentTabNum)}
          >
            {() => <QuestionList remoteData={remoteData} onItemClick={onItemClick} />}
          </Pagination>
        )}
      </Tabs>
    </div>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
