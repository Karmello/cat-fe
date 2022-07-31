import React from 'react'
import { Divider, Form, Button, Grid, Checkbox } from 'semantic-ui-react'
import { FormikProps } from 'formik'
import times from 'lodash/times'

import {
  MAX_NUM_OF_ANSWERS,
  MIN_NUM_OF_ANSWERS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  ANSWER_INPUT_MAX_LENGTH,
} from 'atw-shared/utils'

import { CreateQuestionFormValues } from 'client/utils'
import { MyDivider } from 'client/components'
import { handleError } from 'client/helpers'
import { checkPresence, checkMinLength, checkMaxLength } from 'client/validation'
import dict from 'client/dictionary'

import initialValues from './initialValues'
import { useContext } from './context'

const optionCellStyle = {
  display: 'flex',
  alignItems: 'top',
  height: '40px',
  whiteSpace: 'nowrap',
  paddingLeft: '10px',
  paddingRight: '10px',
} as Record<string, string>

type Props = {
  formikProps: FormikProps<CreateQuestionFormValues>
}

const NewQuestionForm = ({ formikProps }: Props) => {
  //
  const {
    values,
    setFieldValue,
    setFieldError,
    resetForm,
    setErrors,
    isSubmitting,
    errors,
  } = formikProps
  const {
    currentViewNum,
    currentNumOfAnswers,
    setCurrentViewNum,
    setCurrentNumOfAnswers,
  } = useContext()

  if (currentViewNum !== 1) return null

  const {
    text,
    answers,
    options: { maxSelectable, multipleChoice },
  } = values

  const onChangeNumOfAnswers = (newNumOfAnswers: number) => {
    setCurrentNumOfAnswers(newNumOfAnswers)
  }

  const onPreview = () => {
    setCurrentViewNum(2)
  }

  const onMultipleChoiceModeChange = (e, { checked }) => {
    setFieldValue('options.multipleChoice', checked)
    setFieldValue('options.maxSelectable', checked ? MIN_NUM_OF_ANSWERS : 1)
  }

  const onMaxSelectableChange = (e, { value }) => {
    setFieldValue('options.maxSelectable', value)
  }

  const onTextChange = (e, { value }) => {
    const err =
      checkPresence(value) ||
      checkMinLength(QUESTION_INPUT_MIN_LENGTH)(value) ||
      checkMaxLength(QUESTION_INPUT_MAX_LENGTH)(value)
    setFieldError('text', err || undefined)
    setFieldValue('text', value)
  }

  const onAnswerChange = (name, errorFieldName) => {
    return (e, { value }) => {
      const err = checkPresence(value) || checkMaxLength(ANSWER_INPUT_MAX_LENGTH)(value)
      setFieldError(errorFieldName, err || undefined)
      setFieldValue(name, value)
    }
  }

  const onChangeNumOfAnswersBtnClick = (e, { value }) => {
    if (value !== currentNumOfAnswers) {
      if (multipleChoice && value < values.options.maxSelectable) {
        setFieldValue('options.maxSelectable', value)
      }
      onChangeNumOfAnswers(value)
    }
    if (value > currentNumOfAnswers) {
      times(value - currentNumOfAnswers, i => {
        errors[`answer${currentNumOfAnswers + 1 + i}`] = ''
      })
    } else if (value < currentNumOfAnswers) {
      setFieldValue(
        'answers',
        values.answers.filter((a, i) => i < value)
      )
      times(currentNumOfAnswers - value, i => {
        delete errors[`answer${currentNumOfAnswers - i}`]
      })
    }
  }

  const onClearBtnClick = () => {
    window.scrollTo(0, 0)
    resetForm({
      values: {
        ...initialValues,
        options: {
          maxSelectable: values.options.maxSelectable,
          multipleChoice: values.options.multipleChoice,
        },
      },
    })
  }

  const onPreviewBtnClick = () => {
    //
    window.scrollTo(0, 0)

    const errs = {
      text:
        checkPresence(values.text) ||
        checkMinLength(QUESTION_INPUT_MIN_LENGTH)(values.text) ||
        checkMaxLength(QUESTION_INPUT_MAX_LENGTH)(values.text),
    }

    Array.from({ length: currentNumOfAnswers }, (v, i) => i).map(i => {
      errs[`answer${i + 1}`] =
        checkPresence(values.answers[i] && values.answers[i].text) ||
        checkMaxLength(ANSWER_INPUT_MAX_LENGTH)(values.answers[i].text)
    })

    if (Object.values(errs).some(err => err)) {
      setErrors(errs)
    } else {
      onPreview()
    }
  }

  return (
    <Form>
      <Grid columns={2} stackable divided reversed="mobile">
        <Grid.Column width={10}>
          <Grid centered>
            <Grid.Column width="12">
              <Form.Input
                name="text"
                label={dict.createQuestionPage.fields.yourQuestion}
                value={text}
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
                      value={answers[n - 1] && answers[n - 1].text}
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
                    options={times(MAX_NUM_OF_ANSWERS - 1, i => ({
                      value: i + 2,
                      label: i + 2,
                    }))}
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
                      !multipleChoice || currentNumOfAnswers <= MIN_NUM_OF_ANSWERS
                    }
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
        <Button
          basic
          color="blue"
          content={dict.createQuestionPage.buttons.clear}
          onClick={onClearBtnClick}
        />
        <Button
          color="blue"
          content={dict.createQuestionPage.buttons.preview}
          onClick={onPreviewBtnClick}
        />
      </Button.Group>
    </Form>
  )
}

export default NewQuestionForm
