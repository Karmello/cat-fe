import React from 'react'
import times from 'lodash/times'

import { Form, Button, Grid, Message, Checkbox, Divider, Segment } from 'semantic-ui-react'

import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { handleError } from 'client/helpers/index'
import dict from 'dictionary/index'

export default ({
  dirty,
  isValid,
  isSubmitting,
  values,
  errors,
  currentNumOfAnswers,
  onMultipleChoiceModeChange,
  onMaxSelectableChange,
  onAddAnswerBtnClick,
  onRemoveAnswerBtnClick,
  onTextChange,
  onAnswerChange,
  onPreview,
}) => {
  //
  const { multipleChoice, maxSelectable } = values.options

  const optionCellStyle = {
    display: 'flex',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    height: '40px',
  }

  return (
    <>
      <Grid columns={2} stackable reversed="mobile vertically">
        <Grid.Column width={10}>
          <Segment>
            <Form.TextArea
              name="text"
              label={dict.createQuestionPage.fields.yourQuestion}
              value={values.text}
              onChange={onTextChange}
              disabled={isSubmitting}
              autoComplete="new-password"
              error={handleError(errors, 'text')}
            />
            {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => {
              const name = `answers[${n - 1}].text`
              const errorFieldName = `answer${n}`
              return (
                <Form.Input
                  key={n}
                  name={name}
                  label={dict.createQuestionPage.fields.answerNumber(n)}
                  value={values.answers[n - 1] && values.answers[n - 1].text}
                  onChange={onAnswerChange(name, errorFieldName)}
                  autoComplete="new-password"
                  error={handleError(errors, errorFieldName)}
                />
              )
            })}
          </Segment>
        </Grid.Column>
        <Grid.Column width={6}>
          <Message info content={dict.createQuestionPage.info} />
          <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
            <div style={optionCellStyle}>
              <Form.Field
                control={Checkbox}
                name="options.multipleChoice"
                label={dict.createQuestionPage.fields.multipleChoiceMode}
                checked={multipleChoice}
                onChange={onMultipleChoiceModeChange}
                toggle
                style={{ whiteSpace: 'nowrap' }}
              />
            </div>
            <div style={optionCellStyle}>
              <Form.Dropdown
                name="options.maxSelectable"
                label={dict.createQuestionPage.fields.maxSelectableAnswers}
                text={String(maxSelectable)}
                value={maxSelectable}
                options={times(currentNumOfAnswers - MIN_NUM_OF_ANSWERS + 1, i => ({
                  value: i + MIN_NUM_OF_ANSWERS,
                  label: i + MIN_NUM_OF_ANSWERS,
                }))}
                onChange={onMaxSelectableChange}
                disabled={
                  /* istanbul ignore next */
                  !multipleChoice || currentNumOfAnswers <= MIN_NUM_OF_ANSWERS
                }
                inline
              />
            </div>
          </div>
          <Divider hidden />
          <Button.Group fluid>
            <Button
              content={
                <>
                  {dict.createQuestionPage.buttons.add}
                  {currentNumOfAnswers < MAX_NUM_OF_ANSWERS &&
                    ' (' + (MAX_NUM_OF_ANSWERS - currentNumOfAnswers) + ')'}
                </>
              }
              disabled={currentNumOfAnswers >= MAX_NUM_OF_ANSWERS}
              onClick={onAddAnswerBtnClick}
            />
            <Button
              content={dict.createQuestionPage.buttons.remove}
              disabled={currentNumOfAnswers <= MIN_NUM_OF_ANSWERS}
              onClick={onRemoveAnswerBtnClick}
            />
          </Button.Group>
        </Grid.Column>
      </Grid>
      <Divider hidden />
      <Button
        floated="right"
        color="blue"
        content={dict.createQuestionPage.buttons.preview}
        disabled={
          /* istanbul ignore next */
          !dirty || !isValid || isSubmitting
        }
        onClick={onPreview}
      />
    </>
  )
}
