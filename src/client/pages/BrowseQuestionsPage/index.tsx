import React, { useState, useEffect, ChangeEvent } from 'react'
import { connect, useDispatch } from 'react-redux'
import { Box } from '@material-ui/core'

import {
  readQuestionsRequest,
  readTopQuestionsRequest,
  readOwnQuestionsRequest,
  readOwnAnsweredQuestionsRequest,
} from 'client/http'

import { setAppModalQuestionId, toggleLoading, resetQuestionsData } from 'client/store/actions'
import { TStore, TRemoteData, TABLE_PAGINATION_MIN_PAGES } from 'utils/index'
import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import useGlobalStyles from 'client/styles'
import Tabs from './Tabs'
import Table from './Table'
import Pagination from './Pagination'
import dict from './dictionary'

type TProps = {
  remoteData: TRemoteData
  isLoading: boolean
  appModalQuestionId: string
}

const BrowseQuestionsPage = ({ remoteData, isLoading, appModalQuestionId }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()

  const [currentTabNum, setCurrentTabNum] = useState(1)
  const [currentTablePageNum, setCurrentTablePageNum] = useState(1)

  useEffect(() => {
    dispatch(resetQuestionsData())
    readQuestionsRequest(1).then(() => dispatch(toggleLoading(false)))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onTabChange = (event: ChangeEvent<{}>, index: number) => {
    setCurrentTabNum(index + 1)
    if (index === 0) {
      setCurrentTablePageNum(1)
      readQuestionsRequest(1).then(() => dispatch(toggleLoading(false)))
    } else if (index === 1) {
      readTopQuestionsRequest().then(() => dispatch(toggleLoading(false)))
    } else if (index === 2) {
      readOwnQuestionsRequest().then(() => dispatch(toggleLoading(false)))
    } else if (index === 3) {
      readOwnAnsweredQuestionsRequest(1).then(() => dispatch(toggleLoading(false)))
    }
  }

  const onPageChange = (pageNo: number) => {
    setCurrentTablePageNum(pageNo)
    if (currentTabNum === 1) {
      readQuestionsRequest(pageNo).then(() => dispatch(toggleLoading(false)))
    } else if (currentTabNum === 2) {
      readTopQuestionsRequest().then(() => dispatch(toggleLoading(false)))
    } else if (currentTabNum === 3) {
      readOwnQuestionsRequest().then(() => dispatch(toggleLoading(false)))
    }
  }

  const onItemClick = (_id: string) => () => {
    dispatch(setAppModalQuestionId(_id))
  }

  const renderPagination = () => {
    if (numOfPages < TABLE_PAGINATION_MIN_PAGES) return null
    return (
      <div className={globalClasses.rightAligned}>
        <Pagination
          numOfPages={numOfPages}
          currentPageNum={currentTablePageNum}
          onPageChange={onPageChange}
        />
      </div>
    )
  }

  const numOfPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  return (
    <Tabs currentTabNum={currentTabNum} onChange={onTabChange}>
      {Object.keys(dict.tabs).map((key, i) => (
        <div key={i}>
          {[1, 4].includes(currentTabNum) && renderPagination()}
          {(!isLoading || appModalQuestionId) && (
            <>
              <Box component="span" display="block" p={1} />
              <Table data={remoteData.questions.data} onItemClick={onItemClick} />
              <Box component="span" display="block" p={1} />
              {renderPagination()}
            </>
          )}
        </div>
      ))}
    </Tabs>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
}))(BrowseQuestionsPage)
