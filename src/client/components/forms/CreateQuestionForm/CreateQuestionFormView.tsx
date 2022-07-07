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

import { TCreateQuestionFormValues } from 'utils/index'
import { checkPresence, checkMinLength, checkMaxLength } from 'client/validation/index'
import dict from 'dictionary/index'

import initialValues from './initialValues'
import initialErrors from './initialErrors'

import CreateQuestionFormView1 from './CreateQuestionFormView1'
import CreateQuestionFormView2 from './CreateQuestionFormView2'

type TProps = {
  onPreview: () => void
  onGoBack: () => void
  onSubmit: (values: TCreateQuestionFormValues, { resetForm }: { resetForm: () => void }) => Promise<void>
  onChangeNumOfAnswers: (newNumOfAnswers: number) => void
  currentViewNum: number
  currentNumOfAnswers: number
}

const CreateQuestionFormView = ({
  onPreview,
  onGoBack,
  onSubmit,
  onChangeNumOfAnswers,
  currentViewNum,
  currentNumOfAnswers,
}: TProps) => (
  <Formik
    initialValues={initialValues}
    initialErrors={initialErrors}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, errors, isSubmitting, handleSubmit, setFieldError, setFieldValue, resetForm, setErrors }) => {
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

      const { multipleChoice } = values.options

      return (
        <>
          <Loader indeterminate active={isSubmitting}>
            {dict.createQuestionPage.loader}
          </Loader>
          {currentViewNum === 1 && (
            <CreateQuestionFormView1
              isSubmitting={isSubmitting}
              values={values}
              errors={errors}
              currentNumOfAnswers={currentNumOfAnswers}
              onMultipleChoiceModeChange={onMultipleChoiceModeChange}
              onMaxSelectableChange={onMaxSelectableChange}
              onChangeNumOfAnswersBtnClick={onChangeNumOfAnswersBtnClick}
              onTextChange={onTextChange}
              onAnswerChange={onAnswerChange}
              onPreview={onPreviewBtnClick}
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

export default CreateQuestionFormView
