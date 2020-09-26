import React from 'react'
import get from 'lodash/get'

import { READ_QUESTIONS_MAX, IRequestQuery, Filter } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, BROWSE_PAGE_CONFIG } from 'utils/index'

import { toggleLoading } from 'client/store/actions'
import { setLocalItem } from 'client/helpers/index'
import { readQuestionsRequest } from 'client/http/index'

import View from './View'

export const getRequestParams = (
  pageNo: number,
  values: TBrowseQuestionsFormValues,
  userId: string
): IRequestQuery => ({
  userId: userId && values.filter === Filter.CreatedByYou ? userId : undefined,
  skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
  limit: READ_QUESTIONS_MAX,
  [values.sortBy]: -1,
  selfAnswered: Number(values.filter === Filter.EditedByYou),
  keywords: get(values, 'keywords'),
  keywordsMode: values.keywords ? values.keywordsMode : undefined,
})

const BrowseQuestionsForm = ({
  dispatch,
  remoteData,
  activePage,
  setActivePage,
  initialValues,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    //
    setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify({ ...values, activePage }))

    const params = getRequestParams(activePage, values, get(remoteData, 'user._id'))

    return readQuestionsRequest(params).then(res => {
      dispatch(toggleLoading(false))
      document.getElementById('questionListSection').scrollIntoView()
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
