import React from 'react'
import get from 'lodash/get'

import { READ_QUESTIONS_MAX, IRequestQuery, Filter, Env } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, TRemoteData, BROWSE_PAGE_CONFIG } from 'utils/index'

import { setLocalItem } from 'client/helpers/index'
import { readQuestionsRequest } from 'client/http/index'

import View from './View'

export const getRequestParams = (
  remoteData: TRemoteData,
  values: TBrowseQuestionsFormValues,
  pageNo: number,
  filterByOtherUser: boolean
): IRequestQuery => {
  //
  let userId
  let selfAnswered = 0

  if (filterByOtherUser) {
    userId = get(remoteData, 'profileUser._id')
  } else if (values.filter === Filter.Created) {
    userId = get(remoteData, 'user._id')
  } else if (values.filter === Filter.Answered) {
    selfAnswered = 1
  } else if (values.filter === Filter.NotAnswered) {
    selfAnswered = -1
  }

  return {
    userId,
    skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
    limit: READ_QUESTIONS_MAX,
    [values.sortBy]: -1,
    selfAnswered,
    keywords: get(values, 'keywords'),
    keywordsMode: values.keywords ? values.keywordsMode : undefined,
  }
}

const BrowseQuestionsForm = ({
  remoteData,
  activePage,
  setActivePage,
  initialValues,
  filterByOtherUser,
  children,
}) => {
  //
  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    //
    setLocalItem(BROWSE_PAGE_CONFIG, JSON.stringify({ ...values, activePage }))
    const params = getRequestParams(remoteData, values, activePage, filterByOtherUser)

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
      filterByOtherUser={filterByOtherUser}
    >
      {isSubmitting => children(isSubmitting)}
    </View>
  )
}

export default BrowseQuestionsForm
