import React from 'react'
import { Formik } from 'formik'
import times from 'lodash/times'

import {
  Loader,
  Form,
  Button,
  Header,
  Grid,
  Message,
  Checkbox,
  Divider,
  Segment,
} from 'semantic-ui-react'

import {
  MIN_NUM_OF_ANSWERS,
  MAX_NUM_OF_ANSWERS,
  QUESTION_INPUT_MIN_LENGTH,
  QUESTION_INPUT_MAX_LENGTH,
  ANSWER_INPUT_MAX_LENGTH,
} from 'shared/utils/index'

import { checkPresence, checkMinLength, checkMaxLength } from 'client/validation/index'
import { handleError } from 'client/helpers/index'
import dict from 'dictionary/index'

import initialValues from './initialValues'
import initialErrors from './initialErrors'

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
              <>
                <Grid columns={2} textAlign="center">
                  <Grid.Column width={10}>
                    <Grid stackable columns={2}>
                      <Grid.Column width={8}>
                        <Form.Field
                          control={Checkbox}
                          name="options.multipleChoice"
                          label={dict.createQuestionPage.fields.multipleChoiceMode}
                          checked={multipleChoice}
                          onChange={onMultipleChoiceModeChange}
                          toggle
                        />
                      </Grid.Column>
                      <Grid.Column width={8}>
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
                        />
                      </Grid.Column>
                    </Grid>
                  </Grid.Column>
                  <Grid.Column width={6}>
                    <Button.Group vertical>
                      <Button
                        disabled={currentNumOfAnswers >= MAX_NUM_OF_ANSWERS}
                        onClick={onAddAnswerBtnClick}
                      >
                        {dict.createQuestionPage.buttons.add}
                        {currentNumOfAnswers < MAX_NUM_OF_ANSWERS &&
                          ' (' + (MAX_NUM_OF_ANSWERS - currentNumOfAnswers) + ')'}
                      </Button>
                      <Button
                        disabled={currentNumOfAnswers <= MIN_NUM_OF_ANSWERS}
                        onClick={onRemoveAnswerBtnClick}
                      >
                        {dict.createQuestionPage.buttons.remove}
                      </Button>
                      <Button
                        color="blue"
                        disabled={
                          /* istanbul ignore next */
                          !dirty || !isValid || isSubmitting
                        }
                        onClick={onPreview}
                      >
                        {dict.createQuestionPage.buttons.preview}
                      </Button>
                    </Button.Group>
                  </Grid.Column>
                </Grid>
                <Grid stackable centered>
                  <Grid.Row columns={2}>
                    <Grid.Column width={8} style={{ maxWidth: '500px' }}>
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
                      </Segment>
                    </Grid.Column>
                    <Grid.Column style={{ maxWidth: '500px' }}>
                      <Segment>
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
                        <Message info content={dict.createQuestionPage.info} />
                      </Segment>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </>
            )}
            {currentViewNum === 2 && (
              <>
                <Message info content={dict.createQuestionPage.preview.info(maxSelectable)} />
                <Grid stackable centered>
                  <Grid.Row>
                    <Grid.Column width="10">
                      <Divider hidden />
                      <Header as="h3" content={values.text} dividing />
                      <Divider hidden />
                      {values.answers.slice(0, currentNumOfAnswers).map((item, i) => (
                        <Form.Field
                          key={i}
                          control={Checkbox}
                          label={item.text}
                          value={i}
                          checked={currentPreviewAnswers.includes(i)}
                          onChange={onPreviewAnswerChange}
                          disabled={isSubmitting}
                          radio={!multipleChoice}
                        />
                      ))}
                      <Divider />
                      <Button
                        floated="right"
                        color="blue"
                        disabled={isSubmitting}
                        onClick={onSubmitBtnClick}
                      >
                        {dict.createQuestionPage.buttons.create}
                      </Button>
                      <Button
                        floated="right"
                        color="blue"
                        disabled={isSubmitting}
                        onClick={onGoBack}
                        basic
                      >
                        {dict.createQuestionPage.buttons.back}
                      </Button>
                    </Grid.Column>
                  </Grid.Row>
                </Grid>
              </>
            )}
          </Form>
        </>
      )
    }}
  </Formik>
)

export default CreateQuestionForm
