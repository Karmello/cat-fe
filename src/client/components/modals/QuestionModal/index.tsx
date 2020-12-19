import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion, Filter } from 'shared/utils/index'
import { storeNewQuestionData } from 'client/store/actions/index'
import { getLocalItem } from 'client/helpers/index'

import {
  answerQuestionRequest,
  deleteQuestionRequest,
  watchQuestionRequest,
} from 'client/http/index'

import {
  TRemoteData,
  TAnswerQuestionFormValues,
  Direction,
  PageKey,
  BROWSE_PAGE_CONFIG,
} from 'utils/index'

import {
  toggleNoAccessModal,
  setCurrentQuestionId,
  storeUpdatedQuestion,
} from 'client/store/actions'

import View from './View'

type TProps = {
  currentPageKey: PageKey
  currentQuestionId: string
  remoteData: TRemoteData
}

const QuestionModal = ({ currentPageKey, currentQuestionId, remoteData }: TProps) => {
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
    if (!remoteData.user || !remoteData.user.active) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(currentData.question, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
      if (
        currentPageKey === PageKey.BrowseQuestionsPage &&
        JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG)).filter === Filter.NotAnswered
      ) {
        setRefreshListAfterClose(true)
      }
    })
  }

  const onDelete = (id: string) => {
    setMakingRequest(true)
    return deleteQuestionRequest(id).then(() => {
      setMakingRequest(false)
      setShowDeleteModal(false)
      dispatch(setCurrentQuestionId(null))
      const hiddenSearchQuestionsButton = document.getElementById('hiddenSearchQuestionsButton')
      if (hiddenSearchQuestionsButton) hiddenSearchQuestionsButton.click()
    })
  }

  const onNavigate = (direction: Direction) => {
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
        currentPageKey === PageKey.BrowseQuestionsPage &&
        JSON.parse(getLocalItem(BROWSE_PAGE_CONFIG)).filter === Filter.Watched
      ) {
        setRefreshListAfterClose(true)
      }
      setMakingRequest(false)
    })
  }

  useEffect(() => {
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
  }, [remoteData, currentQuestionId])

  if (!currentData || !currentQuestionId) return null

  return (
    <View
      no={currentData.no}
      showQuickNavigation={
        remoteData.questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage
      }
      currentQuestionId={currentQuestionId}
      inputData={currentData.question}
      onSubmit={onSubmit}
      onDelete={onDelete}
      closeAppModal={onClose}
      deletable={remoteData.user && remoteData.user._id === currentData.question.userId}
      makingRequest={makingRequest}
      showDeleteModal={showDeleteModal}
      setShowDeleteModal={setShowDeleteModal}
      onNavigate={onNavigate}
      onWatchClick={onWatchClick}
    />
  )
}

export default QuestionModal
