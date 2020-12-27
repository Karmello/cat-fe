import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { useLocation, useHistory } from 'react-router-dom'
import qs from 'qs'

import { READ_QUESTIONS_MAX, Filter } from 'shared/utils/index'
import { PageKey, TStore, TRemoteData, BROWSE_PAGE_CONFIG } from 'utils/index'
import { resetQuestionsData } from 'client/store/actions/index'
import { getLocalItem, getPageByKey } from 'client/helpers/index'

import View from './View'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentQuestionId: string
}

const BrowseQuestionsPage = ({ dispatch, remoteData, currentQuestionId }: TProps) => {
  //
  const { user, profileUser, questions } = remoteData

  const { pathname, search } = useLocation()
  const { push, replace } = useHistory()

  const pagePath = getPageByKey(PageKey.BrowseQuestionsPage).path
  const browsePageConfig = JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG))
  const totalPages = Math.ceil(questions.count / READ_QUESTIONS_MAX)

  const [activePage, setActivePage] = useState<number>(1)
  const [filterByOtherUser, setFilterByOtherUser] = useState<boolean>(false)

  const [paginationDisabled, setPaginationDisabled] = useState<boolean>(false)

  /* istanbul ignore next */
  const onPageNoChange = pageNo => {
    setActivePage(Number(pageNo))
    document.getElementById('hiddenSearchQuestionsButton').click()
  }

  /* istanbul ignore next */
  const onScrollUpBtnClick = () => document.getElementById('questionListSection').scrollIntoView()

  /* istanbul ignore next */
  const onRemoveUsername = () => {
    setFilterByOtherUser(false)
    push(getPageByKey(PageKey.BrowseQuestionsPage).path)
  }

  useEffect(() => {
    if (pathname === pagePath) {
      //
      if (!remoteData.user || !remoteData.user.active) browsePageConfig.filter = Filter.All
      const { _id } = qs.parse(search.substring(1))

      if (_id) {
        if (profileUser && profileUser._id === _id && _id !== user._id) {
          setFilterByOtherUser(true)
          setActivePage(1)
          browsePageConfig.filter = Filter.Created
          document.getElementById('hiddenSearchQuestionsButton').click()
        } else {
          replace(pagePath)
        }
      } else {
        setFilterByOtherUser(false)
        setActivePage(1)
        document.getElementById('hiddenSearchQuestionsButton').click()
      }
    }
    return () => {
      setFilterByOtherUser(false)
      setActivePage(1)
      if (pathname !== pagePath) dispatch(resetQuestionsData())
    }
  }, [
    dispatch,
    replace,
    pathname,
    search,
    profileUser,
    user,
    pagePath,
    browsePageConfig.filter,
    filterByOtherUser,
    remoteData.user,
  ])

  return (
    <View
      dispatch={dispatch}
      totalPages={totalPages}
      activePage={activePage}
      setActivePage={setActivePage}
      paginationDisabled={paginationDisabled}
      setPaginationDisabled={setPaginationDisabled}
      remoteData={remoteData}
      currentQuestionId={currentQuestionId}
      onPageNoChange={onPageNoChange}
      onScrollUpBtnClick={onScrollUpBtnClick}
      onRemoveUsername={onRemoveUsername}
      browsePageConfig={browsePageConfig}
      filterByOtherUser={filterByOtherUser}
    />
  )
}

export default connect(
  /* istanbul ignore next */
  (store: TStore) => ({
    remoteData: store.remoteData,
    currentQuestionId: store.app.currentQuestionId,
  })
)(BrowseQuestionsPage)
