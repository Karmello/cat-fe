import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Checkbox, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'
import { QuestionStats } from 'client/components/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

type TProps = {
  currentQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  closeAppModal: () => void
}

const AnswerQuestionForm = ({ currentQuestionId, inputData, onSubmit, closeAppModal }: TProps) => {
  //
  const {
    text,
    answers,
    options: { multipleChoice, maxSelectable },
  } = inputData

  const didVote = answers.some(answer => answer.votesInfo.didVote)

  return (
    <>
      <Header as="h3">{text}</Header>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue }) => (
          <>
            <Modal
              open={Boolean(currentQuestionId)}
              onClose={closeAppModal}
              size={(didVote ? 'big' : 'small') as any}
            >
              <Header
                icon={<Icon name="question circle" color="blue" />}
                content={dict.get.questionNumber(inputData)}
              />
              <Modal.Content>
                {!didVote ? (
                  <>
                    <Header as="h3" content={text} />
                    <Divider hidden />
                    <Form loading={isSubmitting}>
                      {answers.map((answer, i) => {
                        const name = multipleChoice ? `answers[${i}].selected` : 'answer'
                        return (
                          <Form.Field
                            key={i}
                            control={Checkbox}
                            name={name}
                            label={answer.text}
                            value={String(i)}
                            checked={
                              multipleChoice
                                ? values.answers[i].selected
                                : values.answer === String(i)
                            }
                            onChange={(e, { value }) => {
                              if (multipleChoice) {
                                const numOfSelected = values.answers.filter(item => item.selected)
                                  .length
                                setFieldValue(
                                  name,
                                  numOfSelected < maxSelectable
                                    ? !values.answers[i].selected
                                    : false
                                )
                              } else {
                                setFieldValue(name, value)
                              }
                            }}
                            radio={!multipleChoice}
                            disabled={isSubmitting}
                          />
                        )
                      })}
                    </Form>
                  </>
                ) : (
                  <QuestionStats inputData={inputData} closeAppModal={closeAppModal} />
                )}
              </Modal.Content>
              <Modal.Actions>
                <Button.Group>
                  <Button content="Close" onClick={closeAppModal} />
                  {!didVote && (
                    <Button
                      content={dict.answerTheQuestion}
                      labelPosition="right"
                      icon="checkmark"
                      positive
                      disabled={!dirty || !isValid || isSubmitting}
                      type="submit"
                      onClick={() => handleSubmit()}
                    />
                  )}
                </Button.Group>
              </Modal.Actions>
            </Modal>
          </>
        )}
      </Formik>
    </>
  )
}

export default AnswerQuestionForm
