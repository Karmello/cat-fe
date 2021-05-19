import React from 'react'
import { Formik } from 'formik'
import { Loader } from 'semantic-ui-react'
import times from 'lodash/times'

import {
  MIN_NUM_OF_ANSWERS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  ANSWER_INPUT_MAX_LENGTH,
} from 'shared/utils/index'

import { checkPresence, checkMinLength, checkMaxLength } from 'client/validation/index'
import dict from 'dictionary/index'

import initialValues from './initialValues'
import initialErrors from './initialErrors'

import CreateQuestionFormView1 from './CreateQuestionFormView1'
import CreateQuestionFormView2 from './CreateQuestionFormView2'

const CreateQuestionForm = ({
  onPreview,
  onGoBack,
  onSubmit,
  onChangeNumOfAnswers,
  currentViewNum,
  currentNumOfAnswers,
}) => (
  <Formik
    initialValues={initialValues}
    initialErrors={initialErrors}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({
      values,
      errors,
      isSubmitting,
      handleSubmit,
      setFieldError,
      setFieldValue,
      dirty,
      isValid,
      resetForm,
    }) => {
      //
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

      const onChangeNumOfAnswersBtnClick = (e, { value }) => {
        if (value !== currentNumOfAnswers) {
          if (multipleChoice) {
            if (maxSelectable === 1) {
              setFieldValue('options.maxSelectable', MIN_NUM_OF_ANSWERS)
            } else if (maxSelectable > MIN_NUM_OF_ANSWERS) {
              setFieldValue('options.maxSelectable', maxSelectable - 1)
            }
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

      const onAnswerChange = (name, errorFieldName) => (e, { value }) => {
        const err = checkPresence(value) || checkMaxLength(ANSWER_INPUT_MAX_LENGTH)(value)
        setFieldError(errorFieldName, err || undefined)
        setFieldValue(name, value)
      }

      const onSubmitBtnClick = () => handleSubmit()

      const onClearBtnClick = () => resetForm()

      const { multipleChoice, maxSelectable } = values.options

      return (
        <>
          <Loader indeterminate active={isSubmitting}>
            {dict.createQuestionPage.loader}
          </Loader>
          {currentViewNum === 1 && (
            <CreateQuestionFormView1
              dirty={dirty}
              isValid={isValid}
              isSubmitting={isSubmitting}
              values={values}
              errors={errors}
              currentNumOfAnswers={currentNumOfAnswers}
              onMultipleChoiceModeChange={onMultipleChoiceModeChange}
              onMaxSelectableChange={onMaxSelectableChange}
              onChangeNumOfAnswersBtnClick={onChangeNumOfAnswersBtnClick}
              onTextChange={onTextChange}
              onAnswerChange={onAnswerChange}
              onPreview={onPreview}
              onClearBtnClick={onClearBtnClick}
            />
          )}
          {currentViewNum === 2 && (
            <CreateQuestionFormView2
              values={values}
              isSubmitting={isSubmitting}
              onSubmitBtnClick={onSubmitBtnClick}
              onGoBack={onGoBack}
            />
          )}
        </>
      )
    }}
  </Formik>
)

export default CreateQuestionForm
