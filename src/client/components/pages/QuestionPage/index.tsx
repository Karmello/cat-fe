import React, { useEffect } from 'react'
import { connect } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { PageKey, TStore } from 'utils/index'
import { getQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'

import View from './View'

const QuestionPage = ({ dispatch }) => {
  //
  const { pathname, search } = useLocation()

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        getQuestionRequest(_id.toString())
          .then(res => {})
          .catch(err => {})
      }
    }
    return () => dispatch(resetQuestionsData())
  }, [dispatch, pathname, search])

  return <View />
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(QuestionPage)
