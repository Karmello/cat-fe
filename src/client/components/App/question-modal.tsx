import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { ModalName } from 'client/utils'
import { storeQuestionData, toggleModal } from 'client/store/actions'
import { useStoreData, useGetQuestion } from 'client/hooks'
import { canUserFetchQuestionDetails } from 'client/hooks/useStoreData'
import { Question } from 'client/components'

const QuestionModal = () => {
  const {
    modal: {
      [ModalName.QuestionModal]: { open, questionId },
    },
  } = useStoreData()

  const dispatch = useDispatch()
  const question = useGetQuestion()

  useEffect(() => {
    if (questionId && canUserFetchQuestionDetails()) {
      question.refetch()
    }
  }, [questionId])

  const onClose = () => {
    dispatch(toggleModal(ModalName.QuestionModal, false, null))
    dispatch(storeQuestionData(null))
  }

  return useMemo(() => {
    if (!questionId) return null
    return (
      <Modal
        open={open}
        centered={true}
        onClose={onClose}
        style={{ height: 'calc(92vh)', overflowY: 'scroll' }}
      >
        <Modal.Content>
          <Question />
        </Modal.Content>
      </Modal>
    )
  }, [questionId])
}

export default QuestionModal
