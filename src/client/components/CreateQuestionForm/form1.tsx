import React from 'react'
import times from 'lodash/times'
import { Form, Button, Grid, Checkbox, Divider } from 'semantic-ui-react'
import { FormikErrors } from 'formik'

import { MIN_NUM_OF_ANSWERS, MAX_NUM_OF_ANSWERS } from 'shared/utils/index'
import { TCreateQuestionFormValues } from 'utils/index'
import { handleError } from 'client/helpers/index'
import { MyDivider } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  isSubmitting: boolean
  values: TCreateQuestionFormValues
  errors: FormikErrors<TCreateQuestionFormValues>
  currentNumOfAnswers: number
  onMultipleChoiceModeChange: (e, { checked }) => void
  onMaxSelectableChange: (e, { value }) => void
  onChangeNumOfAnswersBtnClick: (e, { value }) => void
  onTextChange: (e, { value }) => void
  onAnswerChange: (name, errorFieldName) => (e, { value }) => void
  onPreview: () => void
  onClearBtnClick: () => void
}

const CreateQuestionFormView1 = ({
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
}: TProps) => {
  //
  const { multipleChoice, maxSelectable } = values.options

  const optionCellStyle = {
    display: 'flex',
    alignItems: 'top',
    height: '40px',
    whiteSpace: 'nowrap',
    paddingLeft: '10px',
    paddingRight: '10px',
  } as Record<string, string>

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
                autoComplete="off"
                error={handleError(errors, 'text')}
              />
              <Divider hidden />
              {Array.from({ length: currentNumOfAnswers }, (v, i) => i + 1).map(n => {
                const name = `answers[${n - 1}].text`
                const errorFieldName = `answer${n}`
                return (
                  <div key={n}>
                    <Form.Input
                      name={name}
                      label={dict.createQuestionPage.fields.answerNumber(n)}
                      value={values.answers[n - 1] && values.answers[n - 1].text}
                      onChange={onAnswerChange(name, errorFieldName)}
                      autoComplete="off"
                      error={handleError(errors, errorFieldName)}
                    />
                    <MyDivider />
                  </div>
                )
              })}
              <Divider hidden />
            </Grid.Column>
          </Grid>
        </Grid.Column>
        <Grid.Column width={6}>
          <Grid centered>
            <Grid.Column width="14">
              <div style={{ display: 'flex', flexFlow: 'row wrap' }}>
                <div style={optionCellStyle}>
                  <label style={{ fontSize: '13px', fontWeight: 'bold' }}>
                    {dict.createQuestionPage.fields.multipleChoiceMode}
                  </label>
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
                    disabled={!multipleChoice || currentNumOfAnswers <= MIN_NUM_OF_ANSWERS}
                    inline
                    pointing="top right"
                  />
                </div>
              </div>
            </Grid.Column>
          </Grid>
        </Grid.Column>
      </Grid>
      <Divider section />
      <Button.Group floated="right">
        <Button basic color="blue" content={dict.createQuestionPage.buttons.clear} onClick={onClearBtnClick} />
        <Button color="blue" content={dict.createQuestionPage.buttons.preview} onClick={onPreview} />
      </Button.Group>
    </Form>
  )
}

export default CreateQuestionFormView1
