import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Segment, Placeholder } from 'semantic-ui-react'
import qs from 'qs'

import { ModalName, PageKey } from 'client/utils'
import { readQuestionRequest } from 'client/http'
import { getPageByKey } from 'client/helpers'
import { resetQuestionsData } from 'client/store/actions'
import { useStoreData } from 'client/hooks'
import { Question } from 'client/components'

const QuestionPage = () => {
  //
  const {
    api: { question, questions },
    modal: {
      [ModalName.QuestionModal]: { questionId },
    },
  } = useStoreData()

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

  const activeQuestion = question || questions.data.find(q => q._id === questionId)

  if (!activeQuestion) {
    return (
      <Placeholder fluid style={{ height: '75px' }}>
        <Placeholder.Image rectangular />
      </Placeholder>
    )
  }

  return (
    <Segment raised>
      <Question />
    </Segment>
  )
}

export default QuestionPage
