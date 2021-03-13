import React from 'react'
import { Modal } from 'semantic-ui-react'

import { ModalName, TAnswerQuestionFormProps } from 'utils/index'
import { AnswerQuestionForm } from 'client/components/index'

const View = (props: TAnswerQuestionFormProps) => {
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
