import React from 'react'
import times from 'lodash/times'
import { Form, Button, Grid, Checkbox, Divider } from 'semantic-ui-react'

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
  onChangeNumOfAnswersBtnClick,
  onTextChange,
  onAnswerChange,
  onPreview,
  onClearBtnClick,
}) => {
  //
  const { multipleChoice, maxSelectable } = values.options

  const optionCellStyle = {
    display: 'flex',
    alignItems: 'top',
    height: '40px',
    whiteSpace: 'nowrap',
    paddingLeft: '10px',
    paddingRight: '10px',
  } as any

  return (
    <Form>
      <Grid columns={2} stackable divided reversed="mobile">
        <Grid.Column width={10}>
          <Grid centered>
            <Grid.Column width="12">
              <Form.Input
                name="text"
                label={dict.createQuestionPage.fields.yourQuestion}
                value={values.text}
                onChange={onTextChange}
                disabled={isSubmitting}
                autoComplete="new-password"
                error={handleError(errors, 'text')}
              />
              <Divider hidden />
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
            </Grid.Column>
          </Grid>
        </Grid.Column>
        <Grid.Column width={6}>
          <Grid centered>
            <Grid.Column width="14">
              <div style={{ display: 'flex', flexFlow: 'row wrap', justifyContent: 'center' }}>
                <div style={optionCellStyle}>
                  <label>{dict.createQuestionPage.fields.multipleChoiceMode}</label>
                  <Form.Field
                    control={Checkbox}
                    name="options.multipleChoice"
                    checked={multipleChoice}
                    onChange={onMultipleChoiceModeChange}
                    toggle
                    style={{ whiteSpace: 'nowrap', marginLeft: '15px' }}
                  />
                </div>
                <div style={optionCellStyle}>
                  <Form.Dropdown
                    label={dict.createQuestionPage.fields.numOfAnswers}
                    text={String(currentNumOfAnswers)}
                    options={times(MAX_NUM_OF_ANSWERS - 1, i => ({ value: i + 2, label: i + 2 }))}
                    value={currentNumOfAnswers}
                    onChange={onChangeNumOfAnswersBtnClick}
                    inline
                    pointing="top right"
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
                    pointing="top right"
                  />
                </div>
              </div>
              <Divider section />
              <Grid centered>
                <Grid.Row>
                  <Button.Group>
                    <Button
                      basic
                      color="blue"
                      content={dict.createQuestionPage.buttons.clear}
                      disabled={
                        /* istanbul ignore next */
                        !dirty
                      }
                      onClick={onClearBtnClick}
                    />
                    <Button
                      color="blue"
                      content={dict.createQuestionPage.buttons.preview}
                      disabled={
                        /* istanbul ignore next */
                        !dirty || !isValid || isSubmitting
                      }
                      onClick={onPreview}
                    />
                  </Button.Group>
                </Grid.Row>
              </Grid>
            </Grid.Column>
          </Grid>
        </Grid.Column>
      </Grid>
    </Form>
  )
}
