import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

type TProps = {
  appModalQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  closeAppModal: () => void
}

const AnswerQuestionForm = ({ appModalQuestionId, inputData, onSubmit, closeAppModal }: TProps) => (
  <>
    <Header as="h3">{inputData.text}</Header>
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ handleSubmit }) => (
        <Form onSubmit={handleSubmit}>
          <Modal open={Boolean(appModalQuestionId)} onClose={closeAppModal}>
            <Modal.Header>{dict.get.questionNumber(inputData)}</Modal.Header>
            <Modal.Content image>
              <Modal.Description></Modal.Description>
            </Modal.Content>
            <Modal.Actions>
              <Button
                content={dict.answerTheQuestion}
                labelPosition="right"
                icon="checkmark"
                positive
              />
            </Modal.Actions>
          </Modal>
        </Form>
      )}
    </Formik>
  </>
)

export default AnswerQuestionForm
