import React, { useEffect } from 'react'

import { READ_QUESTIONS_MAX, IRequestQuery } from 'shared/utils/index'
import { TBrowseQuestionsFormValues, Filter } from 'utils/index'

import { resetQuestionsData, toggleLoading } from 'client/store/actions'
import { readQuestionsRequest } from 'client/http/index'

import View from './View'

const getRequestParams = (
  pageNo: number,
  { filter, sortBy }: TBrowseQuestionsFormValues,
  userId: string
): IRequestQuery => ({
  userId: userId && filter === Filter.CreatedByYou ? userId : undefined,
  skip: (Number(pageNo) - 1) * READ_QUESTIONS_MAX,
  limit: READ_QUESTIONS_MAX,
  [sortBy]: -1,
  selfAnswered: filter === Filter.EditedByYou,
})

const BrowseQuestionsForm = ({ dispatch, remoteData }) => {
  //
  useEffect(() => {
    dispatch(resetQuestionsData())
    return () => dispatch(resetQuestionsData())
  }, [dispatch])

  const onSubmit = (values: TBrowseQuestionsFormValues) => {
    console.log(remoteData)
    const pageNo = 1
    return readQuestionsRequest(
      getRequestParams(pageNo, values, remoteData.user ? remoteData.user._id : undefined)
    ).then(res => {
      dispatch(toggleLoading(false))
    })
  }

  return <View onSubmit={onSubmit} remoteData={remoteData} />
}

export default BrowseQuestionsForm
