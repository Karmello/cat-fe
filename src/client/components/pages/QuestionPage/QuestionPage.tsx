import React, { useEffect } from 'react'
import { Dispatch } from 'redux'
import { connect } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import {
  PageKey,
  FormName,
  TStore,
  TRemoteData,
  TModal,
  TBrowseQuestionsFormValues,
} from 'utils/index'

import { IQuestion } from 'shared/utils/index'
import { getQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'

import View from './QuestionPage.view'

type TProps = {
  dispatch: Dispatch
  inputData: IQuestion
  remoteData: TRemoteData
  modal: TModal
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const QuestionPage = (props: TProps) => {
  //
  const { dispatch, remoteData, modal, currentPageKey, browseQuestionsForm } = props

  const { pathname, search } = useLocation()

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) getQuestionRequest(_id.toString())
    }
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [dispatch, pathname, search])

  return (
    <View
      dispatch={dispatch}
      remoteData={remoteData}
      modal={modal}
      currentPageKey={currentPageKey}
      browseQuestionsForm={browseQuestionsForm}
    />
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  modal: store.modal,
  currentPageKey: store.app.currentPageKey,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionPage)
