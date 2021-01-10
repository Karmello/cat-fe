import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'

import { IQuestion } from 'shared/utils/index'
import { Direction, PageKey, ModalName, TRemoteData, TBrowseQuestionsFormValues } from 'utils/index'
import { storeNewQuestionData, toggleModal } from 'client/store/actions/index'

import View from './View'

type TProps = {
  remoteData: TRemoteData
  currentPageKey: PageKey
  currentQuestionId: string
  browseQuestionsForm: TBrowseQuestionsFormValues
}

const QuestionModal = (props: TProps) => {
  //
  const dispatch = useDispatch()

  const [currentData, setCurrentData] = useState<{ question: IQuestion; no: number }>(null)
  const [refreshListAfterClose, setRefreshListAfterClose] = useState<boolean>(false)

  const onClose = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
    dispatch(storeNewQuestionData(null))
    if (refreshListAfterClose) {
      setRefreshListAfterClose(false)
      document.getElementById('hiddenSearchQuestionsButton').click()
    }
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
    dispatch(toggleModal(ModalName.QuestionModal, true, remoteData.questions.data[newIndex]._id))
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
      dispatch={dispatch}
      no={currentData.no}
      inputData={currentData.question}
      setRefreshListAfterClose={setRefreshListAfterClose}
      closeAppModal={onClose}
      onNavigate={onNavigate}
      {...props}
    />
  )
}

export default QuestionModal
