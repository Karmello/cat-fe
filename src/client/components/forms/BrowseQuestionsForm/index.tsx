import React from 'react'
import get from 'lodash/get'

import { READ_QUESTIONS_MAX, IRequestQuery, Filter, Env } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, BROWSE_PAGE_CONFIG } from 'utils/index'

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
  remoteData,
  activePage,
  setActivePage,
  initialValues,
  children,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify({ ...values, activePage }))
    const params = getRequestParams(activePage, values, get(remoteData, 'user._id'))
    return readQuestionsRequest(params)
      .then(res =>
        res.data.count > 0
          ? document.getElementById('questionListSection').scrollIntoView()
          : window.scrollTo(0, 0)
      )
      .catch(err => {
        if (process.env.NODE_ENV !== Env.Test) console.error(err)
      })
  }

  return (
    <View
      onSubmit={onSubmit}
      remoteData={remoteData}
      setActivePage={setActivePage}
      initialValues={initialValues}
    >
      {isSubmitting => children(isSubmitting)}
    </View>
  )
}

export default BrowseQuestionsForm
