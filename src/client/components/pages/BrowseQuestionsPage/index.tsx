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

const requestMethods = [
  readQuestionsRequest,
  readTopQuestionsRequest,
  readOwnQuestionsRequest,
  readOwnAnsweredQuestionsRequest,
]

let numOfPages = 0

const onRequestDone = (dispatch, setShowTopPagination, res) => {
  numOfPages = Math.ceil(res.data.count / READ_QUESTIONS_MAX)
  if (numOfPages > 1) setShowTopPagination(true)
  dispatch(toggleLoading(false))
}

const BrowseQuestionsPage = ({ remoteData, isLoading, appModalQuestionId }: TProps) => {
  //
  const globalClasses = useGlobalStyles()
  const dispatch = useDispatch()

  const [currentTabNum, setCurrentTabNum] = useState(1)
  const [currentTablePageNum, setCurrentTablePageNum] = useState(1)
  const [showTopPagination, setShowTopPagination] = useState(false)

  useEffect(() => {
    dispatch(resetQuestionsData())
    requestMethods[0](1).then(res => onRequestDone(dispatch, setShowTopPagination, res))
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onTabChange = (event: ChangeEvent<{}>, tabIndex: number) => {
    setShowTopPagination(false)
    setCurrentTabNum(tabIndex + 1)
    setCurrentTablePageNum(1)
    requestMethods[tabIndex](1).then(res => onRequestDone(dispatch, setShowTopPagination, res))
  }

  const onPageChange = (pageNo: number) => {
    setCurrentTablePageNum(pageNo)
    requestMethods[currentTabNum - 1](pageNo).then(res =>
      onRequestDone(dispatch, setShowTopPagination, res)
    )
  }

  const onItemClick = (index: number, _id: string) => dispatch(setAppModalQuestionId(_id))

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

  return (
    <Tabs loggedIn={Boolean(remoteData.user)} currentTabNum={currentTabNum} onChange={onTabChange}>
      {Object.keys(dict.tabs).map((key, i) => (
        <div key={i}>
          {showTopPagination && renderPagination()}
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
