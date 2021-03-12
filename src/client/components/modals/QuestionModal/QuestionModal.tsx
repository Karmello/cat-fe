import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import {
  Direction,
  PageKey,
  ModalName,
  TRemoteData,
  TModal,
  TBrowseQuestionsFormValues,
} from 'utils/index'

import { IQuestion } from 'shared/utils/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'

import View from './QuestionModal.view'

type TProps = {
  currentPageKey: PageKey
  remoteData: TRemoteData
  modal: TModal
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const QuestionModal = (props: TProps) => {
  //
  const dispatch = useDispatch()

  const [currentData, setCurrentData] = useState<{ question: IQuestion; no: number }>(null)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)
  const [showStats, setShowStats] = useState<boolean>(false)

  const onClose = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
    dispatch(storeNewQuestionData(null))
    setShowStats(false)
  }

  const onNavigate = (direction: Direction) => {
    setShowStats(false)
    const { remoteData, modal } = props
    const currentIndex = remoteData.questions.data.findIndex(
      q => q._id === modal[ModalName.QuestionModal].questionId
    )
    const newIndex =
      direction === Direction.Prev
        ? currentIndex > 0
          ? currentIndex - 1
          : remoteData.questions.data.length - 1
        : currentIndex < remoteData.questions.data.length - 1
        ? currentIndex + 1
        : 0
    dispatch(toggleModal(ModalName.QuestionModal, true, remoteData.questions.data[newIndex]._id))
  }

  useEffect(() => {
    const { remoteData, modal } = props
    const { newQuestion, questions } = remoteData
    if (newQuestion && newQuestion._id === modal[ModalName.QuestionModal].questionId) {
      setCurrentData({ question: newQuestion, no: null })
    } else if (questions.data.length > 0) {
      questions.data.find((item, i) => {
        const result = item._id === modal[ModalName.QuestionModal].questionId
        if (result) setCurrentData({ question: item, no: i + 1 })
        return result
      })
    }
  }, [props])

  if (!currentData || !props.modal[ModalName.QuestionModal].questionId) return null

  return (
    <View
      dispatch={dispatch}
      no={currentData.no}
      inputData={currentData.question}
      closeModal={onClose}
      onNavigate={onNavigate}
      makingRequest={makingRequest}
      setMakingRequest={setMakingRequest}
      showStats={showStats}
      setShowStats={setShowStats}
      {...props}
    />
  )
}

export default QuestionModal
