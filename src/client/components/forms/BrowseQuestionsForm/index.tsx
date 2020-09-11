import React from 'react'

import { READ_QUESTIONS_MAX, IRequestQuery, Filter } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, BROWSE_PAGE_CONFIG } from 'utils/index'

import { resetQuestionsData, toggleLoading } from 'client/store/actions'
import { setLocalItem } from 'client/helpers/index'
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
  initialValues,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    //
    setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify({ ...values, activePage }))
    window.scrollTo(0, 0)
    setItemsFound(-1)
    dispatch(resetQuestionsData())
    //
    const params = getRequestParams(
      activePage,
      values,
      remoteData.user ? remoteData.user._id : undefined
    )

    return readQuestionsRequest(params).then(res => {
      document.getElementById('questionListSection').scrollIntoView()
      dispatch(toggleLoading(false))
      setItemsFound(res.data.count)
    })
  }

  return (
    <View
      onSubmit={onSubmit}
      remoteData={remoteData}
      setActivePage={setActivePage}
      initialValues={initialValues}
    />
  )
}

export default BrowseQuestionsForm
