import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Segment, Placeholder } from 'semantic-ui-react'
import get from 'lodash/get'
import qs from 'qs'

import { PageKey, TStore, TRemoteData } from 'utils/index'
import { readQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  remoteData: TRemoteData
}

const QuestionPage = ({ remoteData }: TProps) => {
  //
  const dispatch = useDispatch()
  const { pathname, search } = useLocation()

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) readQuestionRequest(_id.toString())
    }
    return () => {
      dispatch(resetQuestionsData())
    }
  }, [pathname, search])

  const question = get(remoteData, 'questions.data[0]', null)

  const onRefreshClick = () => window.location.reload()

  return (
    <>
      {question ? (
        <Segment raised>
          <AnswerQuestionForm inputData={question} onRefreshClick={onRefreshClick} />
        </Segment>
      ) : (
        <Placeholder fluid style={{ height: '75px' }}>
          <Placeholder.Image rectangular />
        </Placeholder>
      )}
    </>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
}))(QuestionPage)
