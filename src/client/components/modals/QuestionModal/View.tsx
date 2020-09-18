import React from 'react'
import { Formik } from 'formik'
import { Form, Button, Header, Modal, Icon, Checkbox, Dropdown, Grid } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import dict from 'client/components/dictionary'

import QuestionStats from './QuestionStats'
import initialValues from './initialValues'

type TProps = {
  no: number
  currentQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  onDelete: (id: string) => void
  closeAppModal: () => void
  deletable: boolean
  showDeleteModal: boolean
  setShowDeleteModal: (show: boolean) => void
  onNavigate: (direction: Direction) => void
}

const AnswerQuestionForm = ({
  no,
  currentQuestionId,
  inputData,
  onSubmit,
  onDelete,
  closeAppModal,
  deletable,
  showDeleteModal,
  setShowDeleteModal,
  onNavigate,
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
          <Modal
            open={Boolean(currentQuestionId)}
            onClose={closeAppModal}
            size={!didVote ? 'small' : 'large'}
          >
            <Modal.Header>
              <Grid>
                <Grid.Row columns={2}>
                  <Grid.Column verticalAlign="middle" width={12}>
                    <Header as="h3" content={no ? `#${no} | ${text}` : text} />
                  </Grid.Column>
                  <Grid.Column verticalAlign="middle" width={4}>
                    <Button.Group floated="right" size="tiny">
                      <Button icon="left chevron" onClick={() => onNavigate(Direction.Prev)} />
                      <Button icon="right chevron" onClick={() => onNavigate(Direction.Next)} />
                    </Button.Group>
                  </Grid.Column>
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
                          multipleChoice ? values.answers[i].selected : values.answer === String(i)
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
              {deletable && (
                <Button.Group floated="left" size="tiny">
                  <div style={{ height: '26px' }}>
                    <Dropdown button icon={false} text="...">
                      <Dropdown.Menu>
                        <Dropdown.Item onClick={() => setShowDeleteModal(true)}>
                          <b style={{ color: 'red' }}>{dict.delete}</b>
                        </Dropdown.Item>
                      </Dropdown.Menu>
                    </Dropdown>
                  </div>
                </Button.Group>
              )}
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
