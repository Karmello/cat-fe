import React, { useState, useEffect, ChangeEvent } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Box } from '@material-ui/core'

import {
  storeFreshQuestionData,
  resetQuestionsData,
  setAppModalQuestionId,
  toggleLoading,
} from 'client/store/actions'

import { readQuestionsRequest } from 'client/http'
import { TStore, TRemoteData, TABLE_BOTTOM_PAGINATION_MIN_PAGES } from 'utils/index'
import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import useGlobalStyles from 'client/styles'
import Tabs from './Tabs'
import Table from './Table'
import Pagination from './Pagination'

type TProps = {
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ remoteData }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()

  const [currentTabNum, setCurrentTabNum] = useState(1)
  const [currentTablePageNum, setCurrentTablePageNum] = useState(1)

  useEffect(() => {
    dispatch(storeFreshQuestionData(null))
    readQuestionsRequest().then(() => dispatch(toggleLoading(false)))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onTabChange = (event: ChangeEvent<{}>, index: number) => {
    console.log('sdfsdfsf')
    setCurrentTabNum(index + 1)
  }

  const onPageChange = (pageNo: number) => {
    setCurrentTablePageNum(pageNo)
    readQuestionsRequest(pageNo).then(() => dispatch(toggleLoading(false)))
  }

  const onItemClick = (_id: string) => () => {
    dispatch(setAppModalQuestionId(_id))
  }

  if (remoteData.questions.data.length === 0) return null

  const numOfPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  return (
    <>
      <Tabs currentTabNum={currentTabNum} onChange={onTabChange}>
        <div>
          <div className={globalClasses.rightAligned}>
            <Pagination
              numOfPages={numOfPages}
              currentPageNum={currentTablePageNum}
              onPageChange={onPageChange}
            />
          </div>
          <Box component="span" display="block" p={1} />
          <Table data={remoteData.questions.data} onItemClick={onItemClick} />
          <Box component="span" display="block" p={1} />
          {numOfPages >= TABLE_BOTTOM_PAGINATION_MIN_PAGES && (
            <div className={globalClasses.rightAligned}>
              <Pagination
                numOfPages={numOfPages}
                currentPageNum={currentTablePageNum}
                onPageChange={onPageChange}
              />
            </div>
          )}
        </div>
        <div></div>
      </Tabs>
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
