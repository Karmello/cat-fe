import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { Modal, Form, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'atw-shared/utils'
import { ModalName } from 'client/utils'
import { storeQuestionData, toggleModal } from 'client/store/actions'
import { QuestionContextMenu, QuestionSubmitForm } from 'client/components'
import { readQuestionRequest } from 'client/http'
import { useStoreData } from 'client/hooks'

import Nav from './nav'

const QuestionModal = () => {
  //
  const {
    app: { currentAccountStatus },
    modal: {
      [ModalName.QuestionModal]: { open, questionId },
    },
    remoteData: { questions, question },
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

  if (!questionId) return null

  const inputData = questions.data.find(q => q._id === questionId) || question

  return (
    <Modal open={open} centered={true} onClose={onClose}>
      <Modal.Content>
        <Form>
          {inputData && (
            <>
              <div style={{ display: 'flex' }}>
                <div style={{ flex: 1 }}>
                  <Nav />
                </div>
                <div>
                  <QuestionContextMenu />
                </div>
              </div>
              <Divider />
              <QuestionSubmitForm />
            </>
          )}
        </Form>
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModal
