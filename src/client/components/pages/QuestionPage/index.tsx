import React, { useEffect, useState } from 'react'
import { Dispatch } from 'redux'
import { connect } from 'react-redux'
import { useLocation } from 'react-router-dom'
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
import { resetQuestionsData } from 'client/store/actions/index'
import { PageErrorMsg } from 'client/components/index'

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

  const { pathname, search } = useLocation()
  const [inputData, setInputData] = useState<IQuestion>(null)
  const [showErrorMsg, setShowErrorMsg] = useState<boolean>(false)

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        getQuestionRequest(_id.toString())
          .then(res => setInputData(res.data.data[0]))
          .catch(err => setShowErrorMsg(true))
      } else {
        setShowErrorMsg(true)
      }
    }
    return () => dispatch(resetQuestionsData())
  }, [dispatch, pathname, search])

  useEffect(() => {
    const updatedQuestion = get(remoteData, 'questions.data[0]', null)
    console.log(updatedQuestion)
    if (inputData) {
      if (updatedQuestion && updatedQuestion.watched !== inputData.watched) {
        setInputData(updatedQuestion)
      } else if (!updatedQuestion) {
        setShowErrorMsg(true)
      }
    }
  }, [inputData, remoteData])

  if (showErrorMsg) {
    return <PageErrorMsg pageError={PageError.NoSuchQuestionError} />
  }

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
