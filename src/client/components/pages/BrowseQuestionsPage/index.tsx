import React, { useEffect } from 'react'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { TRemoteData, TBrowseQuestionsFormValues } from 'utils/index'
import { BrowseQuestionsForm, QuestionList, Pagination, Tabs } from 'client/components/index'

import connect from './connect'
import dict from './dictionary'

type TProps = {
  remoteData: TRemoteData
  resetQuestionsData: () => void
  onItemClick: (index: number, _id: string) => void
  getMakeReqMethod: (
    setPageNo,
    setTabNum
  ) => (pageNo: number, formValues: TBrowseQuestionsFormValues) => void
}

const BrowseQuestionsPage = ({
  remoteData,
  resetQuestionsData,
  onItemClick,
  getMakeReqMethod,
}: TProps) => {
  //
  let makeRequest
  let formValues

  useEffect(() => {
    resetQuestionsData()
    return () => resetQuestionsData()
  }, [resetQuestionsData])

  return (
    <div style={{ width: '700px', maxWidth: '100%' }}>
      <Tabs tabs={dict.tabs}>
        {(tabNum, setTabNum) => (
          <>
            <div style={{ display: tabNum === 1 ? 'initial' : 'none' }}>
              <BrowseQuestionsForm
                onSyncValidationSuccess={(values: TBrowseQuestionsFormValues) => {
                  formValues = values
                  makeRequest(1, formValues)
                }}
              />
            </div>
            <div style={{ display: tabNum === 2 ? 'initial' : 'none' }}>
              <Pagination
                numOfPages={Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)}
                onChange={pageNo => makeRequest(pageNo, formValues)}
              >
                {(pageNo, setPageNo) => {
                  makeRequest = getMakeReqMethod(setPageNo, setTabNum)
                  return <QuestionList remoteData={remoteData} onItemClick={onItemClick} />
                }}
              </Pagination>
            </div>
          </>
        )}
      </Tabs>
    </div>
  )
}

export default connect(BrowseQuestionsPage)
