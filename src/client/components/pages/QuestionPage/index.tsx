import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { IQuestion } from 'shared/utils/index'
import { PageKey } from 'utils/index'
import { getQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'

import View from './View'

const QuestionPage = ({ dispatch }) => {
  //
  const { pathname, search } = useLocation()
  const [inputData, setInputData] = useState<IQuestion>(null)

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) {
        getQuestionRequest(_id.toString())
          .then(res => setInputData(res.data.data[0]))
          .catch(err => setInputData(null))
      }
    }
    return () => dispatch(resetQuestionsData())
  }, [dispatch, pathname, search])

  return <View inputData={inputData} />
}

export default connect()(QuestionPage)
