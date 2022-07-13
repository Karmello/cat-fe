import React, { useEffect } from 'react'
import { connect, useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Segment, Placeholder } from 'semantic-ui-react'
import qs from 'qs'

import { IQuestion } from 'shared/utils/index'
import { PageKey, TStore } from 'utils/index'
import { readQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  question: IQuestion
}

const QuestionPage = ({ question }: TProps) => {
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
  question: store.remoteData.question,
}))(QuestionPage)
