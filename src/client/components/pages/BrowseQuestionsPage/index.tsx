import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { BrowseQuestionsForm, QuestionList, Pagination, Tabs } from 'client/components/index'
import { setAppModalQuestionId, toggleLoading, resetQuestionsData } from 'client/store/actions'
import { TStore, TRemoteData } from 'utils/index'
import dict from './dictionary'

type TProps = {
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ remoteData }: TProps) => {
  //
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(resetQuestionsData())
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Tabs tabs={dict.tabs}>
        {(tabNum, setTabNum) => {
          return (
            <>
              <div style={{ display: tabNum === 1 ? 'initial' : 'none' }}>
                <BrowseQuestionsForm
                  onRequestDone={() => {
                    dispatch(toggleLoading(false))
                    setTabNum(2)
                  }}
                />
              </div>
              <div style={{ display: tabNum === 2 ? 'initial' : 'none' }}>
                <Pagination numOfPages={Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)}>
                  {() => <QuestionList remoteData={remoteData} onItemClick={onItemClick} />}
                </Pagination>
              </div>
            </>
          )
        }}
      </Tabs>
    </div>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
