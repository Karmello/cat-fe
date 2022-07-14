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
  const [isFetchingVoting, setFetchingVoting] = useState<boolean>(false)

  const onFetchingVotingEnd = () => setFetchingVoting(false)

  useEffect(() => {
    if (questionId && currentAccountStatus !== AccountStatus.UNKNOWN) {
      setFetchingVoting(true)
      readQuestionRequest(questionId).then(onFetchingVotingEnd, onFetchingVotingEnd)
    }
  }, [questionId])

  const onDropdownRefreshClick = () => {
    setFetchingVoting(true)
    readQuestionRequest(questionId).then(onFetchingVotingEnd, onFetchingVotingEnd)
  }

  const onClose = () => {
    if (!isFetchingVoting) {
      dispatch(toggleModal(ModalName.QuestionModal, false, null))
      dispatch(storeQuestionData(null))
    }
  }

  if (!questionId) return null

  const inputData = questions.data.find(q => q._id === questionId) || question

  return (
    <Modal open={open} centered={true} onClose={onClose}>
      <Modal.Content>
        <Form loading={isFetchingVoting}>
          {inputData && (
            <>
              <div style={{ display: 'flex' }}>
                <div style={{ flex: 1 }}>
                  <Nav />
                </div>
                <div>
                  <QuestionContextMenu
                    inputData={inputData}
                    makingRequest={false}
                    reanswerMode={false}
                    setMakingRequest={() => null}
                    setReanswerMode={() => null}
                    onModalClose={onClose}
                    onRefreshClick={onDropdownRefreshClick}
                  />
                </div>
              </div>
              <Divider />
              <QuestionSubmitForm inputData={{ ...inputData, ...question }} isFetchingVoting={isFetchingVoting} />
            </>
          )}
        </Form>
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModal
