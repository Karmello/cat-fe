import React, { useEffect } from 'react'

import { READ_QUESTIONS_MAX, IRequestQuery } from 'shared/utils/index'
import { TBrowseQuestionsFormValues } from 'utils/index'

import { resetQuestionsData, toggleLoading } from 'client/store/actions'
import { readQuestionsRequest } from 'client/http/index'

import View from './View'

const getRequestParams = (
  pageNo: number,
  { sortBy }: TBrowseQuestionsFormValues
): IRequestQuery => ({
  userId: undefined,
  skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
  limit: READ_QUESTIONS_MAX,
  [sortBy]: -1,
})

const BrowseQuestionsForm = ({ dispatch }) => {
  //
  useEffect(() => {
    dispatch(resetQuestionsData())
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    const pageNo = 1
    return readQuestionsRequest(getRequestParams(pageNo, values)).then(res => {
      dispatch(toggleLoading(false))
    })
  }

  return <View onSubmit={onSubmit} />
}

export default BrowseQuestionsForm
