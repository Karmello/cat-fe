import React from 'react'
import { Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { ModalName, TModal, TRemoteData, Direction, PageKey } from 'utils/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  no: number
  modal: TModal
  inputData: IQuestion
  remoteData: TRemoteData
  currentPageKey: PageKey
  closeModal: () => void
  onNavigate: (direction: Direction) => void
}

const View = (props: TProps) => {
  //
  return (
    <Modal
      open={props.modal[ModalName.QuestionModal].open}
      size="tiny"
      centered={false}
      onClose={props.closeModal}
    >
      <Modal.Content>
        <AnswerQuestionForm {...props} />
      </Modal.Content>
    </Modal>
  )
}

export default View
