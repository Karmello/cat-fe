import React, { useEffect } from 'react'
import { Dispatch } from 'redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { PageKey } from 'utils/index'
import { getQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'

import QuestionPageView from './QuestionPageView'

type TProps = {
  dispatch: Dispatch
}

const QuestionPage = (props: TProps) => {
  //
  const { dispatch } = props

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

  return <QuestionPageView />
}

export default QuestionPage
