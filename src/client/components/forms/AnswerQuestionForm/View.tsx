import React from 'react'
import { Formik } from 'formik'
import {
  Form,
  Button,
  Header,
  Modal,
  Icon,
  Checkbox,
  Divider,
  Dropdown,
  Grid,
} from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'
import { QuestionStats } from 'client/components/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

type TProps = {
  currentQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  onDelete: () => void
  closeAppModal: () => void
}

const AnswerQuestionForm = ({
  currentQuestionId,
  inputData,
  onSubmit,
  onDelete,
  closeAppModal,
}: TProps) => {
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
              <Modal.Header>
                <Grid>
                  <Grid.Row columns={2}>
                    <Grid.Column verticalAlign="bottom">
                      <Header
                        as="h3"
                        icon={<Icon name="question circle" color="blue" />}
                        content={dict.get.questionNumber(inputData)}
                      />
                    </Grid.Column>
                    <Grid.Column verticalAlign="bottom">
                      <Button.Group floated="right" size="tiny">
                        <Dropdown button text="..." icon={false}>
                          <Dropdown.Menu>
                            <Dropdown.Item onClick={onDelete}>
                              <b style={{ color: 'red' }}>{dict.delete}</b>
                            </Dropdown.Item>
                          </Dropdown.Menu>
                        </Dropdown>
                      </Button.Group>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </Modal.Header>
              <Modal.Content>
                {!didVote ? (
                  <>
                    <Header as="h4" content={text} />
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
                  <QuestionStats inputData={inputData} />
                )}
              </Modal.Content>
              <Modal.Actions>
                <Button.Group>
                  <Button content={dict.close} onClick={closeAppModal} />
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
