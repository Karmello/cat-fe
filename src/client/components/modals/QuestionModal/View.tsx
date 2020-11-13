import React from 'react'
import { Formik } from 'formik'

import {
  Form,
  Button,
  Header,
  Modal,
  Icon,
  Checkbox,
  Dropdown,
  Grid,
  Loader,
  Segment,
  Divider,
} from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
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

const AnswerQuestionForm = ({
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
              size={!didVote ? 'small' : 'large'}
            >
              <Modal.Header>
                <Grid>
                  <Grid.Row columns={showQuickNavigation ? 2 : 1}>
                    <Grid.Column verticalAlign="middle" width={showQuickNavigation ? 12 : 16}>
                      <Header as="h3" content={no ? `#${no} | ${text}` : text} />
                    </Grid.Column>
                    {showQuickNavigation && (
                      <Grid.Column verticalAlign="middle" width={4}>
                        <Button.Group floated="right" size="tiny">
                          <Button icon="left chevron" onClick={onNavPrevClick} />
                          <Button icon="right chevron" onClick={onNavNextClick} />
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
                      /* istanbul ignore next */
                      const onAnswerChange = (e, { value }) => {
                        if (multipleChoice) {
                          const numOfSelected = values.answers.filter(item => item.selected).length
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
                          <Dropdown.Item onClick={onDropdownDeleteClick}>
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
                      disabled={
                        /* istanbul ignore next */
                        !dirty || !isValid || isSubmitting
                      }
                      type="submit"
                      onClick={onQuestionSubmitClick}
                    />
                  )}
                </Button.Group>
              </Modal.Actions>
            </Modal>
          )
        }}
      </Formik>
      <Modal size="tiny" open={showDeleteModal} onClose={onModalClose}>
        <Header icon={<Icon name="remove" color="red" />} content={dict.warning} />
        <Modal.Content>
          {dict.deleteQuestionWarning}
          {isDeleting && (
            /* istanbul ignore next */
            <Segment basic padded>
              <Divider hidden />
              <Form loading={true}>
                <Loader />
              </Form>
            </Segment>
          )}
        </Modal.Content>
        <Modal.Actions>
          <Button.Group>
            <Button disabled={isDeleting} content={dict.back} onClick={onModalCancelClick} />
            <Button
              disabled={isDeleting}
              content={dict.delete}
              onClick={onModalAcceptClick}
              color="red"
            />
          </Button.Group>
        </Modal.Actions>
      </Modal>
    </>
  )
}

export default AnswerQuestionForm
