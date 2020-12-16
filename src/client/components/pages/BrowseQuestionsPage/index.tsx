import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'

import { PageKey, TStore, TRemoteData, BROWSE_PAGE_CONFIG } from 'utils/index'

import { READ_QUESTIONS_MAX } from 'shared/utils/index'
import { getLocalItem, getPageByKey } from 'client/helpers/index'

import View from './View'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
}

const BrowseQuestionsPage = ({ dispatch, remoteData }: TProps) => {
  //
  const { pathname, search } = useLocation()
  const { push, replace } = useHistory()

  const pagePath = getPageByKey(PageKey.BrowseQuestionsPage).path
  const browsePageConfig = JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG))
  const totalPages = Math.ceil(remoteData.questions.count / READ_QUESTIONS_MAX)

  const [activePage, setActivePage] = useState<number>(1)

  const [paginationDisabled, setPaginationDisabled] = useState<boolean>(false)
  const [displayUsername, setDisplayUsername] = useState<boolean>(false)

  /* istanbul ignore next */
  const onPageNoChange = pageNo => {
    setActivePage(Number(pageNo))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  /* istanbul ignore next */
  const onScrollUpBtnClick = () => document.getElementById('questionListSection').scrollIntoView()

  /* istanbul ignore next */
  const onRemoveUsername = () => {
    push(getPageByKey(PageKey.BrowseQuestionsPage).path)
    setDisplayUsername(false)
    setActivePage(1)
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  useEffect(() => {
    if (pathname === pagePath) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        if (remoteData.profileUser && remoteData.profileUser._id === _id) {
          setDisplayUsername(true)
          setActivePage(1)
          document.getElementById('hiddenSearchQuestionsButton').click()
        } else {
          replace(pagePath)
        }
      } else {
        setDisplayUsername(false)
        setActivePage(1)
        document.getElementById('hiddenSearchQuestionsButton').click()
      }
    }
  }, [replace, pathname, search, remoteData.profileUser, pagePath])

  return (
    <View
      dispatch={dispatch}
      totalPages={totalPages}
      activePage={activePage}
      setActivePage={setActivePage}
      displayUsername={displayUsername}
      paginationDisabled={paginationDisabled}
      setPaginationDisabled={setPaginationDisabled}
      remoteData={remoteData}
      onPageNoChange={onPageNoChange}
      onScrollUpBtnClick={onScrollUpBtnClick}
      onRemoveUsername={onRemoveUsername}
      browsePageConfig={browsePageConfig}
    />
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
  })
)(BrowseQuestionsPage)
