import React from 'react'

import { READ_QUESTIONS_MAX, IRequestQuery, Filter } from 'shared/utils/index'
import { TBrowseQuestionsFormValues } from 'utils/index'

import { resetQuestionsData, toggleLoading } from 'client/store/actions'
import { readQuestionsRequest } from 'client/http/index'

import View from './View'

const getRequestParams = (
  pageNo: number,
  { keywords, keywordsMode, filter, sortBy }: TBrowseQuestionsFormValues,
  userId: string
): IRequestQuery => ({
  userId: userId && filter === Filter.CreatedByYou ? userId : undefined,
  skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
  limit: READ_QUESTIONS_MAX,
  [sortBy]: -1,
  selfAnswered: Number(filter === Filter.EditedByYou),
  keywords: keywords ? keywords : undefined,
  keywordsMode: keywords ? keywordsMode : undefined,
})

const BrowseQuestionsForm = ({
  dispatch,
  remoteData,
  activePage,
  setActivePage,
  setItemsFound,
}) => {
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    window.scrollTo(0, 0)
    setItemsFound(-1)
    dispatch(resetQuestionsData())
    return readQuestionsRequest(
      getRequestParams(activePage, values, remoteData.user ? remoteData.user._id : undefined)
    ).then(res => {
      document.getElementById('questionListSection').scrollIntoView()
      dispatch(toggleLoading(false))
      setItemsFound(res.data.count)
    })
  }

  return <View onSubmit={onSubmit} remoteData={remoteData} setActivePage={setActivePage} />
}

export default BrowseQuestionsForm
