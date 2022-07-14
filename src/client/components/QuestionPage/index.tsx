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

  const onRefreshClick = () => window.location.reload()

  return (
    <>
      {question ? (
        <Segment raised>
          {/* <QuestionContextMenu
            inputData={inputData}
            makingRequest={makingRequest}
            reanswerMode={reanswerMode}
            setMakingRequest={setMakingRequest}
            setReanswerMode={setReanswerMode}
            onModalClose={onModalClose}
            onRefreshClick={onRefreshClick}
          /> */}
          <QuestionSubmitForm inputData={question} onRefreshClick={onRefreshClick} />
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
