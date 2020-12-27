import React from 'react'
import { Formik } from 'formik'
import { Loader, Form } from 'semantic-ui-react'

import {
  MIN_NUM_OF_ANSWERS,
  MAX_NUM_OF_ANSWERS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  ANSWER_INPUT_MAX_LENGTH,
} from 'shared/utils/index'

import { checkPresence, checkMinLength, checkMaxLength } from 'client/validation/index'
import dict from 'dictionary/index'

import initialValues from './../initialValues'
import initialErrors from './../initialErrors'

import View1 from './View1'
import View2 from './View2'

const CreateQuestionForm = ({
  onPreview,
  onGoBack,
  onSubmit,
  onAddAnswer,
  onRemoveAnswer,
  currentViewNum,
  currentNumOfAnswers,
  currentPreviewAnswers,
  setCurrentPreviewAnswers,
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
    }) => {
      /* istanbul ignore next */
      const onMultipleChoiceModeChange = (e, { checked }) => {
        setCurrentPreviewAnswers([])
        setFieldValue('options.multipleChoice', checked)
        setFieldValue('options.maxSelectable', checked ? MIN_NUM_OF_ANSWERS : 1)
      }

      /* istanbul ignore next */
      const onMaxSelectableChange = (e, { value }) => {
        setFieldValue('options.maxSelectable', value)
      }

      /* istanbul ignore next */
      const onTextChange = (e, { value }) => {
        const err =
          checkPresence(value) ||
          checkMinLength(QUESTION_INPUT_MIN_LENGTH)(value) ||
          checkMaxLength(QUESTION_INPUT_MAX_LENGTH)(value)
        setFieldError('text', err || undefined)
        setFieldValue('text', value)
      }

      /* istanbul ignore next */
      const onAddAnswerBtnClick = () => {
        if (currentNumOfAnswers < MAX_NUM_OF_ANSWERS) {
          if (multipleChoice && maxSelectable === 1)
            setFieldValue('options.maxSelectable', MIN_NUM_OF_ANSWERS)
          errors[`answer${currentNumOfAnswers + 1}`] = ''
          onAddAnswer()
        }
      }

      /* istanbul ignore next */
      const onRemoveAnswerBtnClick = () => {
        if (currentNumOfAnswers > MIN_NUM_OF_ANSWERS) {
          if (multipleChoice && maxSelectable > MIN_NUM_OF_ANSWERS) {
            setFieldValue('options.maxSelectable', maxSelectable - 1)
          }
          setFieldValue(
            'answers',
            values.answers.filter((a, i) => i < currentNumOfAnswers - 1)
          )
          delete errors[`answer${currentNumOfAnswers}`]
          onRemoveAnswer()
        }
      }

      /* istanbul ignore next */
      const onAnswerChange = (name, errorFieldName) => (e, { value }) => {
        const err = checkPresence(value) || checkMaxLength(ANSWER_INPUT_MAX_LENGTH)(value)
        setFieldError(errorFieldName, err || undefined)
        setFieldValue(name, value)
      }

      /* istanbul ignore next */
      const onPreviewAnswerChange = (e, { value }) => {
        if (multipleChoice) {
          if (currentPreviewAnswers.includes(value)) {
            currentPreviewAnswers.splice(currentPreviewAnswers.indexOf(value), 1)
            setCurrentPreviewAnswers([...currentPreviewAnswers])
          } else if (currentPreviewAnswers.length < maxSelectable) {
            setCurrentPreviewAnswers([...currentPreviewAnswers, value])
          }
        } else {
          setCurrentPreviewAnswers([value])
        }
      }

      /* istanbul ignore next */
      const onSubmitBtnClick = () => handleSubmit()

      const { multipleChoice, maxSelectable } = values.options

      return (
        <>
          <Loader indeterminate active={isSubmitting}>
            {dict.createQuestionPage.loader}
          </Loader>
          <Form>
            {currentViewNum === 1 && (
              <View1
                dirty={dirty}
                isValid={isValid}
                isSubmitting={isSubmitting}
                values={values}
                errors={errors}
                currentNumOfAnswers={currentNumOfAnswers}
                onMultipleChoiceModeChange={onMultipleChoiceModeChange}
                onMaxSelectableChange={onMaxSelectableChange}
                onAddAnswerBtnClick={onAddAnswerBtnClick}
                onRemoveAnswerBtnClick={onRemoveAnswerBtnClick}
                onTextChange={onTextChange}
                onAnswerChange={onAnswerChange}
                onPreview={onPreview}
              />
            )}
            {currentViewNum === 2 && (
              <View2
                values={values}
                isSubmitting={isSubmitting}
                currentNumOfAnswers={currentNumOfAnswers}
                currentPreviewAnswers={currentPreviewAnswers}
                onPreviewAnswerChange={onPreviewAnswerChange}
                onSubmitBtnClick={onSubmitBtnClick}
                onGoBack={onGoBack}
              />
            )}
          </Form>
        </>
      )
    }}
  </Formik>
)

export default CreateQuestionForm
