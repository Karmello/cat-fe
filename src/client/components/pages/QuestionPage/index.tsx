import React, { useEffect } from 'react'
import { connect } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Button } from 'semantic-ui-react'
import qs from 'qs'

import { PageKey, TStore } from 'utils/index'
import { getQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { setCurrentQuestionId, resetQuestionsData } from 'client/store/actions/index'

const QuestionPage = ({ dispatch, remoteData }) => {
  //
  const { pathname, search } = useLocation()

  const onClick = () => dispatch(setCurrentQuestionId(remoteData.questions.data[0]._id))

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

  return (
    <>
      <Button primary floated="right" onClick={onClick}>
        Display the question
      </Button>
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(QuestionPage)
