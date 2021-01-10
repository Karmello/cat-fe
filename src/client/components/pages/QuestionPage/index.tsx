import React, { useEffect, useState, useCallback } from 'react'
import { Dispatch } from 'redux'
import { connect } from 'react-redux'
import { useLocation, useHistory } from 'react-router-dom'
import get from 'lodash/get'
import qs from 'qs'

import {
  PageKey,
  PageError,
  FormName,
  TStore,
  TRemoteData,
  TBrowseQuestionsFormValues,
} from 'utils/index'

import { IQuestion } from 'shared/utils/index'
import { getQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData, setError } from 'client/store/actions/index'

import View from './View'

type TProps = {
  dispatch: Dispatch
  inputData: IQuestion
  remoteData: TRemoteData
  currentPageKey: PageKey
  currentQuestionId: string
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const QuestionPage = (props: TProps) => {
  //
  const { dispatch, remoteData, currentPageKey, currentQuestionId, browseQuestionsForm } = props

  const { push } = useHistory()
  const { pathname, search } = useLocation()
  const [inputData, setInputData] = useState<IQuestion>(null)

  const displayErrorPage = useCallback(() => {
    dispatch(setError(PageError.NoSuchQuestionError))
    push(getPageByKey(PageKey.ErrorPage).path)
  }, [dispatch, push])

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        getQuestionRequest(_id.toString())
          .then(res => setInputData(res.data.data[0]))
          .catch(() => displayErrorPage())
      } else {
        displayErrorPage()
      }
    }
    return () => dispatch(resetQuestionsData())
  }, [dispatch, pathname, search, displayErrorPage])

  useEffect(() => {
    const updatedQuestion = get(remoteData, 'questions.data[0]', null)
    if (inputData) {
      if (updatedQuestion && updatedQuestion.watched !== inputData.watched) {
        setInputData(updatedQuestion)
      } else if (!updatedQuestion) {
        displayErrorPage()
      }
    }
  }, [inputData, remoteData, displayErrorPage])

  return (
    <View
      dispatch={dispatch}
      inputData={inputData}
      remoteData={remoteData}
      currentPageKey={currentPageKey}
      currentQuestionId={currentQuestionId}
      browseQuestionsForm={browseQuestionsForm}
    />
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  currentPageKey: store.app.currentPageKey,
  currentQuestionId: store.app.currentQuestionId,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionPage)
