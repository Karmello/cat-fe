import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { Divider, Loader, Form, Button, Grid, Checkbox } from 'semantic-ui-react'
import { Formik } from 'formik'
import times from 'lodash/times'

import {
  MIN_NUM_OF_ANSWERS,
  MAX_NUM_OF_ANSWERS,
  AppError,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  ANSWER_INPUT_MAX_LENGTH,
  IQuestion,
} from 'shared/utils/index'

import { PageKey, AppSnackBarType } from 'utils/index'
import { MySection, MyDivider, QuestionSubmitForm } from 'client/components/index'
import { createQuestionRequest } from 'client/http/index'
import { toggleSnackBar } from 'client/store/actions/index'
import { checkPresence, checkMinLength, checkMaxLength } from 'client/validation/index'
import { handleError } from 'client/helpers/index'
import dict from 'dictionary/index'

import initialValues from './initialValues'
import initialErrors from './initialErrors'

const optionCellStyle = {
  display: 'flex',
  alignItems: 'top',
  height: '40px',
  whiteSpace: 'nowrap',
  paddingLeft: '10px',
  paddingRight: '10px',
} as Record<string, string>

const CreateQuestionPage = () => {
  //
  const [currentViewNum, setCurrentViewNum] = useState<number>(1)
  const [currentNumOfAnswers, setCurrentNumOfAnswers] = useState<number>(MIN_NUM_OF_ANSWERS)
  const dispatch = useDispatch()

  const onChangeNumOfAnswers = (newNumOfAnswers: number) => {
    setCurrentNumOfAnswers(newNumOfAnswers)
  }

  const onPreview = () => {
    setCurrentViewNum(2)
  }

  const onGoBack = () => {
    setCurrentViewNum(1)
    window.scrollTo(0, 0)
  }

  const onSubmit = (values, { resetForm }) =>
    createQuestionRequest({
      ...values,
      answers: values.answers.filter(({ text }) => text).map(item => item.text),
    })
      .then(() => {
        resetForm({ values: '' })
        setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
        setCurrentViewNum(1)
      })
      .catch(err => {
        if (err !== AppError.IllegalAction) {
          resetForm({ values: '' })
          setCurrentNumOfAnswers(MIN_NUM_OF_ANSWERS)
          setCurrentViewNum(1)
          dispatch(toggleSnackBar(AppSnackBarType.Error, dict.createQuestionPage.error))
        }
      })

  return (
    <MySection name={PageKey.CreateQuestionPage}>
      <Formik
        initialValues={initialValues}
        initialErrors={initialErrors}
        onSubmit={onSubmit}
        validateOnChange={false}
        validateOnBlur={false}
      >
        {({ values, errors, isSubmitting, handleSubmit, setFieldError, setFieldValue, resetForm, setErrors }) => {
          //
          const { multipleChoice, maxSelectable } = values.options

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

          const onSubmitBtnClick = () => handleSubmit()

          return (
            <>
              <Loader indeterminate active={isSubmitting}>
                {dict.createQuestionPage.loader}
              </Loader>
              {currentViewNum === 1 && (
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
              )}
              {currentViewNum === 2 && (
                <div style={{ maxWidth: '450px', margin: ' 0 auto' }}>
                  <QuestionSubmitForm
                    previewMode={true}
                    inputData={
                      {
                        ...values,
                        answers: values.answers.filter(({ text }) => text).map(item => item.text),
                      } as IQuestion
                    }
                  />
                  <Divider hidden />
                  <Button.Group floated="right">
                    <Button color="blue" onClick={() => !isSubmitting && onGoBack()} basic>
                      {dict.createQuestionPage.buttons.back}
                    </Button>
                    <Button color="blue" onClick={() => !isSubmitting && onSubmitBtnClick()}>
                      {dict.createQuestionPage.buttons.create}
                    </Button>
                  </Button.Group>
                </div>
              )}
            </>
          )
        }}
      </Formik>
      <Divider hidden section />
    </MySection>
  )
}

export default CreateQuestionPage
