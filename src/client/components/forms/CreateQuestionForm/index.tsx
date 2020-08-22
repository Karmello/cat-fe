import React from 'react'
import { Formik } from 'formik'
import { Loader, Form, Button } from 'semantic-ui-react'

import { QUESTION_INPUT_MIN_LENGTH, QUESTION_INPUT_MAX_LENGTH } from 'shared/utils/index'
import { TextInput, MaxSelectableInfo } from 'client/components/index'
import dict from 'client/components/dictionary'

import EditableAnswers from './EditableAnswers'
import Options from './Options'
import DrySelectableAnswers from './DrySelectableAnswers'

const CreateQuestionForm = ({
  initialValues,
  onPreview,
  onGoBack,
  onSubmit,
  currentViewNum,
  currentNumOfAnswers,
  setCurrentNumOfAnswers,
}) => (
  <Formik
    initialValues={initialValues}
    initialErrors={initialValues}
    onSubmit={onSubmit}
    validateOnChange={false}
    validateOnBlur={false}
  >
    {({ values, isSubmitting, handleSubmit }) => (
      <>
        <Loader indeterminate active={isSubmitting}>
          {dict.submitting}
        </Loader>
        <Form onSubmit={handleSubmit}>
          {currentViewNum === 1 && (
            <>
              {/* <TextInput
                name="text"
                label={dict.yourQuestion}
                minLength={QUESTION_INPUT_MIN_LENGTH}
                maxLength={QUESTION_INPUT_MAX_LENGTH}
                allowSpecialChars={true}
              />
              <EditableAnswers
                currentNumOfAnswers={currentNumOfAnswers}
                setCurrentNumOfAnswers={setCurrentNumOfAnswers}
              />
              <Options
                currentNumOfAnswers={currentNumOfAnswers}
                formValues={values}
                change={() => null}
              /> */}
              <Button.Group color="blue" floated="right">
                <Button onClick={onPreview}>{dict.preview}</Button>
              </Button.Group>
            </>
          )}
          {currentViewNum === 2 && (
            <>
              {/* <TextInput text={values.text} />
              <DrySelectableAnswers inputData={values} currentNumOfAnswers={currentNumOfAnswers} />
              <MaxSelectableInfo
                numOfAnswers={currentNumOfAnswers}
                multipleChoice={values.multipleChoice}
                maxSelectable={values.maxSelectable}
              /> */}
              <Button.Group color="blue" floated="right">
                <Button onClick={onGoBack}>{dict.back}</Button>
                <Button>{dict.create}</Button>
              </Button.Group>
            </>
          )}
        </Form>
      </>
    )}
  </Formik>
)

export default CreateQuestionForm
