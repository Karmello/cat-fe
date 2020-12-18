import React from 'react'

import {
  Form,
  Button,
  Header,
  Message,
  Modal,
  Checkbox,
  Divider,
  Segment,
  Icon,
} from 'semantic-ui-react'

import dict from 'client/components/dictionary'
import QuestionStats from './../QuestionStats'

export default ({
  text,
  didVote,
  isSubmitting,
  answers,
  multipleChoice,
  values,
  setFieldValue,
  maxSelectable,
  dirty,
  isValid,
  onQuestionSubmitClick,
  inputData,
}) => (
  <Modal.Content scrolling>
    <Message
      info
      content={
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <Icon name="question circle outline" color="grey" size="big" />
          <Header>
            <div style={{ fontStyle: 'italic', paddingLeft: '10px' }}>{text}</div>
          </Header>
        </div>
      }
    />
    {!didVote ? (
      <Segment basic padded>
        <Form size="big" loading={isSubmitting}>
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
                checked={multipleChoice ? values.answers[i].selected : values.answer === String(i)}
                onChange={onAnswerChange}
                radio={!multipleChoice}
                disabled={isSubmitting}
              />
            )
          })}
        </Form>
        <Divider hidden />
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
      </Segment>
    ) : (
      <QuestionStats inputData={inputData} />
    )}
  </Modal.Content>
)
