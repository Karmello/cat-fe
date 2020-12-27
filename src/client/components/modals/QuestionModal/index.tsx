import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { act } from 'react-dom/test-utils'

import { IQuestion, Filter } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction, PageKey, BROWSE_PAGE_CONFIG } from 'utils/index'
import { storeNewQuestionData } from 'client/store/actions/index'
import { getLocalItem } from 'client/helpers/index'

import {
  answerQuestionRequest,
  deleteQuestionRequest,
  watchQuestionRequest,
} from 'client/http/index'

import {
  toggleNoAccessModal,
  setCurrentQuestionId,
  storeUpdatedQuestion,
} from 'client/store/actions'

import View from './View'

const QuestionModal = props => {
  //
  const dispatch = useDispatch()

  const [currentData, setCurrentData] = useState<{ question: IQuestion; no: number }>(null)
  const [showDeleteModal, setShowDeleteModal] = useState<boolean>(false)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)
  const [refreshListAfterClose, setRefreshListAfterClose] = useState<boolean>(false)

  const onClose = () => {
    dispatch(setCurrentQuestionId(null))
    dispatch(storeNewQuestionData(null))
    if (refreshListAfterClose) {
      setRefreshListAfterClose(false)
      document.getElementById('hiddenSearchQuestionsButton').click()
    }
  }

  const onSubmit = (values: TAnswerQuestionFormValues) => {
    const { remoteData, currentPageKey } = props
    if (!remoteData.user || !remoteData.user.active) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(currentData.question, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
      const browsePageConfig = JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG))
      if (
        currentPageKey === PageKey.BrowseQuestionsPage &&
        browsePageConfig &&
        browsePageConfig.filter === Filter.NotAnswered
      ) {
        setRefreshListAfterClose(true)
      }
    })
  }

  const onDelete = (id: string) => {
    act(() => setMakingRequest(true))
    return deleteQuestionRequest(id).then(() => {
      act(() => {
        setMakingRequest(false)
        setShowDeleteModal(false)
      })
      dispatch(setCurrentQuestionId(null))
      const hiddenSearchQuestionsButton = document.getElementById('hiddenSearchQuestionsButton')
      if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
    })
  }

  const onNavigate = (direction: Direction) => {
    const { remoteData, currentQuestionId } = props
    const currentIndex = remoteData.questions.data.findIndex(q => q._id === currentQuestionId)
    const newIndex =
      direction === Direction.Prev
        ? currentIndex > 0
          ? currentIndex - 1
          : remoteData.questions.data.length - 1
        : currentIndex < remoteData.questions.data.length - 1
        ? currentIndex + 1
        : 0
    dispatch(setCurrentQuestionId(remoteData.questions.data[newIndex]._id))
  }

  const onWatchClick = () => {
    setMakingRequest(true)
    watchQuestionRequest(currentData.question._id).then(() => {
      if (
        props.currentPageKey === PageKey.BrowseQuestionsPage &&
        JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG)).filter === Filter.Watched
      ) {
        setRefreshListAfterClose(true)
      }
      setMakingRequest(false)
    })
  }

  useEffect(() => {
    const { remoteData, currentQuestionId } = props
    const { newQuestion, questions } = remoteData
    if (newQuestion && newQuestion._id === currentQuestionId) {
      setCurrentData({ question: newQuestion, no: null })
    } else if (questions.data.length > 0) {
      questions.data.find((item, i) => {
        const result = item._id === currentQuestionId
        if (result) setCurrentData({ question: item, no: i + 1 })
        return result
      })
    }
  }, [props])

  if (!currentData || !props.currentQuestionId) return null

  return (
    <View
      no={currentData.no}
      inputData={currentData.question}
      onSubmit={onSubmit}
      onDelete={onDelete}
      closeAppModal={onClose}
      makingRequest={makingRequest}
      showDeleteModal={showDeleteModal}
      setShowDeleteModal={setShowDeleteModal}
      onNavigate={onNavigate}
      onWatchClick={onWatchClick}
      {...props}
    />
  )
}

export default QuestionModal
