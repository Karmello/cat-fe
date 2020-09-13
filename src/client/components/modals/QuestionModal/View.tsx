import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Checkbox, Dropdown, Grid } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues } from 'utils/index'
import { QuestionStats } from 'client/components/index'
import dict from 'client/components/dictionary'

import initialValues from './initialValues'

type TProps = {
  currentQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  onDelete: (id: string) => void
  closeAppModal: () => void
  deletable: boolean
  showDeleteModal: boolean
  setShowDeleteModal: (show: boolean) => void
}

const AnswerQuestionForm = ({
  currentQuestionId,
  inputData,
  onSubmit,
  onDelete,
  closeAppModal,
  deletable,
  showDeleteModal,
  setShowDeleteModal,
}: TProps) => {
  //
  const {
    _id,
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
              size={!didVote ? 'small' : undefined}
            >
              <Modal.Header>
                <Grid>
                  <Grid.Row columns={deletable ? 2 : 1}>
                    <Grid.Column verticalAlign="middle" width={deletable ? 12 : 16}>
                      <Header
                        as="h3"
                        icon={<Icon name="question circle" color="blue" />}
                        content={text}
                      />
                    </Grid.Column>
                    {deletable && (
                      <Grid.Column verticalAlign="middle" width="4">
                        <Button.Group floated="right" size="tiny">
                          <div style={{ height: '26px' }}>
                            <Dropdown button icon={false} text="..." direction="left">
                              <Dropdown.Menu>
                                <Dropdown.Item onClick={() => setShowDeleteModal(true)}>
                                  <b style={{ color: 'red' }}>{dict.delete}</b>
                                </Dropdown.Item>
                              </Dropdown.Menu>
                            </Dropdown>
                          </div>
                        </Button.Group>
                      </Grid.Column>
                    )}
                  </Grid.Row>
                </Grid>
              </Modal.Header>
              <Modal.Content>
                {!didVote ? (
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
                                numOfSelected < maxSelectable ? !values.answers[i].selected : false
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
      <Modal size="tiny" open={showDeleteModal} onClose={() => setShowDeleteModal(false)}>
        <Header icon={<Icon name="remove" color="red" />} content={dict.warning} />
        <Modal.Content>{dict.deleteQuestionWarning}</Modal.Content>
        <Modal.Actions>
          <Button.Group>
            <Button content={dict.back} onClick={() => setShowDeleteModal(false)} />
            <Button color="red" content={dict.delete} onClick={() => onDelete(_id)} />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    </>
  )
}

export default AnswerQuestionForm
