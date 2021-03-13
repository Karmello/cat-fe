import React from 'react'
import { Modal } from 'semantic-ui-react'

import { ModalName, TQuestionProps } from 'utils/index'
import { QuestionForm } from 'client/components/index'

const View = (props: TQuestionProps) => {
  //
  return (
    <Modal
      open={props.modal[ModalName.QuestionModal].open}
      size="tiny"
      centered={false}
      onClose={props.closeModal}
    >
      <Modal.Content>
        <QuestionForm {...props} />
      </Modal.Content>
    </Modal>
  )
}

export default View
