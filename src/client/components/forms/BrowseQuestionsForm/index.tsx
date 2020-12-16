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
  userId: string,
  displayUsername: boolean
): IRequestQuery => ({
  userId: displayUsername ? userId : undefined,
  skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
  limit: READ_QUESTIONS_MAX,
  [values.sortBy]: -1,
  selfAnswered: displayUsername ? Number(values.filter === Filter.Answered) : 0,
  keywords: get(values, 'keywords'),
  keywordsMode: values.keywords ? values.keywordsMode : undefined,
})

const BrowseQuestionsForm = ({
  remoteData,
  activePage,
  setActivePage,
  initialValues,
  displayUsername,
  children,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify({ ...values, activePage }))
    const params = getRequestParams(
      activePage,
      values,
      get(remoteData, 'profileUser._id'),
      displayUsername
    )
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
      displayUsername={displayUsername}
    >
      {isSubmitting => children(isSubmitting)}
    </View>
  )
}

export default BrowseQuestionsForm
