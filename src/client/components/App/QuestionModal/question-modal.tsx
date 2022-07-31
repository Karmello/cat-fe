import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Modal, Form, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'shared/utils/index'
import { ModalName } from 'utils/index'
import { storeQuestionData, toggleModal } from 'client/store/actions/index'
import { QuestionContextMenu, QuestionSubmitForm } from 'client/components/index'
import { readQuestionRequest } from 'client/http/index'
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
