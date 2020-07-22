import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { BrowseQuestionsForm, QuestionList, Pagination, Tabs } from 'client/components/index'
import { setAppModalQuestionId, toggleLoading, resetQuestionsData } from 'client/store/actions'
import { readQuestionsRequest } from 'client/http/index'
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
  let makeRequest

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Tabs tabs={dict.tabs}>
        {(tabNum, setTabNum) => {
          return (
            <>
              <div style={{ display: tabNum === 1 ? 'initial' : 'none' }}>
                <BrowseQuestionsForm onSyncValidationSuccess={() => makeRequest(1)} />
              </div>
              <div style={{ display: tabNum === 2 ? 'initial' : 'none' }}>
                <Pagination
                  numOfPages={Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)}
                  onChange={pageNo => makeRequest(pageNo)}
                >
                  {(pageNo, setPageNo) => {
                    makeRequest = (pageNo: number) => {
                      return readQuestionsRequest(pageNo, '5eeb976152c1dc555c2d676c').then(res => {
                        dispatch(toggleLoading(false))
                        setPageNo(pageNo)
                        setTabNum(2)
                      })
                    }
                    return <QuestionList remoteData={remoteData} onItemClick={onItemClick} />
                  }}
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
