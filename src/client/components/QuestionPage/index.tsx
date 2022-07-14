import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useLocation } from 'react-router-dom'
import { Segment, Placeholder } from 'semantic-ui-react'
import qs from 'qs'

import { PageKey } from 'utils/index'
import { readQuestionRequest } from 'client/http/index'
import { getPageByKey } from 'client/helpers/index'
import { resetQuestionsData } from 'client/store/actions/index'
import { QuestionContextMenu, QuestionSubmitForm } from 'client/components/index'
import { useStoreData } from 'client/hooks'

const QuestionPage = () => {
  //
  const {
    remoteData: { question },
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

  return (
    <>
      {question ? (
        <Segment raised>
          <div style={{ textAlign: 'right' }}>
            <QuestionContextMenu
              inputData={question}
              makingRequest={false}
              reanswerMode={false}
              setMakingRequest={() => null}
              setReanswerMode={() => null}
            />
          </div>
          <QuestionSubmitForm inputData={question} />
        </Segment>
      ) : (
        <Placeholder fluid style={{ height: '75px' }}>
          <Placeholder.Image rectangular />
        </Placeholder>
      )}
    </>
  )
}

export default QuestionPage
