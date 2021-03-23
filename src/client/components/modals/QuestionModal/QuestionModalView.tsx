import React from 'react'
import { Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { Direction } from 'utils/index'
import { AnswerQuestionForm } from 'client/components/index'

type TProps = {
  open: boolean
  no: number
  inputData: IQuestion
  closeModal: () => void
  onNavigate: (direction: Direction) => void
}

const QuestionModalView = (props: TProps) => {
  //
  return (
    <Modal open={props.open} size="tiny" centered={false} onClose={props.closeModal}>
      <Modal.Content>
        <AnswerQuestionForm {...props} />
      </Modal.Content>
    </Modal>
  )
}

export default QuestionModalView
