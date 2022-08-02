import { useEffect, useMemo } from 'react'
import { useDispatch } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { storeQuestionData, toggleModal } from 'client/store/actions'
import { readQuestionRequest } from 'client/http'
import { useStoreData } from 'client/hooks'
import { Question } from 'client/components'

const QuestionModal = () => {
  const {
    app: { currentAccountStatus },
    modal: {
      [ModalName.QuestionModal]: { open, questionId },
    },
  } = useStoreData()

  const dispatch = useDispatch()

  useEffect(() => {
    if (questionId && currentAccountStatus !== AccountStatus.UNKNOWN) {
      readQuestionRequest(questionId)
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
