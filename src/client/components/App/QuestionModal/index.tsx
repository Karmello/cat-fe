import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Modal, Form, Divider } from 'semantic-ui-react'

import { AccountStatus } from 'shared/utils/index'
import { Direction, ModalName } from 'utils/index'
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
      [ModalName.QuestionModal]: { open, questionId, questionNo },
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

  const onNavigate = (direction: Direction) => {
    //
    const currentIndex = questions.data.findIndex(q => q._id === questionId)

    let newIndex, newNo

    if (direction === Direction.Prev) {
      if (currentIndex > 0) {
        newIndex = currentIndex - 1
        newNo = questionNo - 1
      } else {
        newIndex = questions.data.length - 1
        newNo = questionNo + questions.data.length - 1
      }
    } else {
      if (currentIndex < questions.data.length - 1) {
        newIndex = currentIndex + 1
        newNo = questionNo + 1
      } else {
        newIndex = 0
        newNo = questionNo - questions.data.length + 1
      }
    }

    dispatch(toggleModal(ModalName.QuestionModal, true, questions.data[newIndex]._id.toString(), newNo))
  }

  if (!questionId) return null

  const inputData = questions.data.find(q => q._id === questionId) || question

  return (
    <Modal open={open} centered={true} onClose={onClose}>
      <Modal.Content>
        <Form loading={isFetchingVoting}>
          {inputData && (
            <>
              <>
                <div style={{ display: 'flex' }}>
                  <div style={{ flex: 1 }}>
                    <Nav no={1} />
                  </div>
                  <div>
                    {/* <QuestionContextMenu
                      inputData={inputData}
                      makingRequest={makingRequest}
                      reanswerMode={reanswerMode}
                      setMakingRequest={setMakingRequest}
                      setReanswerMode={setReanswerMode}
                      onModalClose={onModalClose}
                      onRefreshClick={onRefreshClick}
                    /> */}
                  </div>
                </div>
                <Divider />
              </>
              <QuestionSubmitForm
                no={questionNo}
                inputData={{ ...inputData, ...question }}
                onNavigate={onNavigate}
                onModalClose={onClose}
                onRefreshClick={onDropdownRefreshClick}
                isFetchingVoting={isFetchingVoting}
              />
            </>
          )}
        </Form>
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModal
