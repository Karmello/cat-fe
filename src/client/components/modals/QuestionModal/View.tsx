import React from 'react'
import { Formik } from 'formik'

import {
  Form,
  Button,
  Header,
  Modal,
  Checkbox,
  Dropdown,
  Grid,
  Divider,
  Segment,
} from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import { UserAvatar, DeleteQuestionModal } from 'client/components/index'
import dict from 'client/components/dictionary'

import QuestionStats from './QuestionStats'
import initialValues from './initialValues'

type TProps = {
  no: number
  showQuickNavigation: boolean
  currentQuestionId: string
  inputData: IQuestion
  onSubmit: (values: TAnswerQuestionFormValues) => any
  onDelete: (id: string) => Promise<any>
  closeAppModal: () => void
  deletable: boolean
  isDeleting: boolean
  showDeleteModal: boolean
  setShowDeleteModal: (show: boolean) => void
  onNavigate: (direction: Direction) => void
}

const View = ({
  no,
  showQuickNavigation,
  currentQuestionId,
  inputData,
  onSubmit,
  onDelete,
  closeAppModal,
  deletable,
  isDeleting,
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

  /* istanbul ignore next */
  const onNavPrevClick = () => onNavigate(Direction.Prev)
  /* istanbul ignore next */
  const onNavNextClick = () => onNavigate(Direction.Next)
  /* istanbul ignore next */
  const onDropdownDeleteClick = () => setShowDeleteModal(true)
  /* istanbul ignore next */
  const onModalCancelClick = () => !isDeleting && setShowDeleteModal(false)
  /* istanbul ignore next */
  const onModalAcceptClick = () => onDelete(_id)
  /* istanbul ignore next */
  const onModalClose = () => !isDeleting && setShowDeleteModal(false)

  return (
    <>
      <Header as="h3">{text}</Header>
      <Formik initialValues={initialValues} onSubmit={onSubmit}>
        {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue }) => {
          //
          /* istanbul ignore next */
          const onQuestionSubmitClick = () => handleSubmit()

          return (
            <Modal
              open={Boolean(currentQuestionId)}
              onClose={closeAppModal}
              size={didVote ? 'large' : undefined}
            >
              <Modal.Header>
                <Grid>
                  <Grid.Row columns={2}>
                    <Grid.Column verticalAlign="middle" width={12}>
                      <Header as="h3">
                        <div style={{ display: 'flex', alignItems: 'center' }}>
                          <div style={{ marginRight: '15px' }}>
                            <UserAvatar customUserId={inputData.userId} size="S" />
                          </div>
                          <div style={{ fontStyle: 'italic' }}>{text}</div>
                          {no && (
                            <div
                              style={{
                                marginLeft: '25px',
                                textDecoration: 'underline',
                              }}
                            >
                              #{no}
                            </div>
                          )}
                        </div>
                      </Header>
                    </Grid.Column>
                    <Grid.Column verticalAlign="middle" width={4}>
                      <Button.Group floated="right">
                        <div style={{ height: '26px' }}>
                          <Dropdown button icon={false} text="Options" pointing="top right">
                            <Dropdown.Menu>
                              {!deletable && (
                                <Dropdown.Item onClick={() => {}}>
                                  <b>{dict.watch}</b>
                                </Dropdown.Item>
                              )}
                              {!deletable && (
                                <Dropdown.Item onClick={() => {}}>
                                  <b>{dict.report}</b>
                                </Dropdown.Item>
                              )}
                              {deletable && (
                                <Dropdown.Item onClick={onDropdownDeleteClick}>
                                  <b>{dict.delete}</b>
                                </Dropdown.Item>
                              )}
                              <Dropdown.Item onClick={closeAppModal}>
                                <b>{dict.close}</b>
                              </Dropdown.Item>
                            </Dropdown.Menu>
                          </Dropdown>
                        </div>
                      </Button.Group>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </Modal.Header>
              <Modal.Content>
                {!didVote ? (
                  <Segment basic padded>
                    <Form size="big" loading={isSubmitting}>
                      {answers.map((answer, i) => {
                        const name = multipleChoice ? `answers[${i}].selected` : 'answer'
                        /* istanbul ignore next */
                        const onAnswerChange = (e, { value }) => {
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
                        }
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
                            onChange={onAnswerChange}
                            radio={!multipleChoice}
                            disabled={isSubmitting}
                          />
                        )
                      })}
                    </Form>
                    <Divider hidden />
                    {!didVote && (
                      <>
                        <Button
                          floated="right"
                          content={dict.answerTheQuestion}
                          labelPosition="right"
                          icon="checkmark"
                          positive
                          disabled={
                            /* istanbul ignore next */
                            !dirty || !isValid || isSubmitting
                          }
                          type="submit"
                          onClick={onQuestionSubmitClick}
                        />
                        <Divider hidden />
                      </>
                    )}
                  </Segment>
                ) : (
                  <QuestionStats inputData={inputData} />
                )}
              </Modal.Content>
              <Modal.Actions>
                {showQuickNavigation && (
                  <Button.Group>
                    <Button icon="left chevron" onClick={onNavPrevClick} />
                    <Button icon="right chevron" onClick={onNavNextClick} />
                  </Button.Group>
                )}
              </Modal.Actions>
            </Modal>
          )
        }}
      </Formik>
      <DeleteQuestionModal
        showDeleteModal={showDeleteModal}
        isDeleting={isDeleting}
        onModalClose={onModalClose}
        onModalAcceptClick={onModalAcceptClick}
        onModalCancelClick={onModalCancelClick}
      />
    </>
  )
}

export default View
