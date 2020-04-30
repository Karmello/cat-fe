import React, { useState, useEffect } from 'react'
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
import Pagination from './Pagination'
import Table from './Table'

type TProps = {
  isLoading: boolean
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ isLoading, remoteData }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()
  const [currentPageNum, setCurrentPageNum] = useState(1)

  useEffect(() => {
    dispatch(storeFreshQuestionData(null))
    readQuestionsRequest().then(() => dispatch(toggleLoading(false)))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onPageChange = (pageNo: number) => {
    setCurrentPageNum(pageNo)
    readQuestionsRequest(pageNo).then(() => dispatch(toggleLoading(false)))
  }

  const onItemClick = (_id: string) => () => {
    dispatch(setAppModalQuestionId(_id))
  }

  if (remoteData.questions.data.length === 0) return null

  const numOfPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  return (
    <>
      <div className={globalClasses.rightAligned}>
        <Pagination
          numOfPages={numOfPages}
          currentPageNum={currentPageNum}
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
            currentPageNum={currentPageNum}
            onPageChange={onPageChange}
          />
        </div>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
  remoteData: store.remoteData,
}))(BrowseQuestionsPage)
