import React from 'react'
import { connect } from 'react-redux'
import { Formik } from 'formik'
import { Form, Button, Header, Message, Checkbox, Divider, Segment, Icon } from 'semantic-ui-react'

import { Filter } from 'shared/utils/index'
import { TStore, TAnswerQuestionFormValues, PageKey, FormName } from 'utils/index'
import { answerQuestionRequest } from 'client/http/index'
import { toggleNoAccessModal, storeUpdatedQuestion } from 'client/store/actions'
import dict from 'dictionary/index'

import initialValues from './initialValues'

const QuestionForm = ({
  dispatch,
  inputData,
  remoteData,
  currentPageKey,
  browseQuestionsForm,
  setRefreshListAfterClose,
  children,
}) => {
  //
  const { text, answers } = inputData
  const { multipleChoice, maxSelectable } = inputData.options

  const onSubmit = (values: TAnswerQuestionFormValues) => {
    if (!remoteData.user || !remoteData.user.active) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(inputData, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
      if (
        currentPageKey === PageKey.BrowseQuestionsPage &&
        browseQuestionsForm.filter === Filter.NotAnswered
      ) {
        setRefreshListAfterClose(true)
      }
    })
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
        children(resetForm)

        /* istanbul ignore next */
        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <>
            <Message
              info
              content={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <Icon name="question circle outline" color="grey" size="big" />
                  <Header>
                    <div style={{ fontStyle: 'italic', paddingLeft: '10px' }}>{text}</div>
                  </Header>
                </div>
              }
            />
            <Segment basic padded>
              <Form size="big" loading={isSubmitting}>
                {answers.map((answer, i) => {
                  const name = multipleChoice ? `answers[${i}].selected` : 'answer'
                  /* istanbul ignore next */
                  const onAnswerChange = (e, { value }) => {
                    if (multipleChoice) {
                      const numOfSelected = values.answers.filter(item => item.selected).length
                      setFieldValue(
                        name,
                        numOfSelected < maxSelectable ? !values.answers[i].selected : false
                      )
                    } else {
                      setFieldValue(name, value)
                    }
                  }
                  return (
                    <Form.Field
                      key={i}
                      control={Checkbox}
                      name={name}
                      label={answer.text}
                      value={String(i)}
                      checked={
                        multipleChoice ? values.answers[i].selected : values.answer === String(i)
                      }
                      onChange={onAnswerChange}
                      radio={!multipleChoice}
                      disabled={isSubmitting}
                    />
                  )
                })}
              </Form>
              <Divider hidden />
              <Button
                floated="right"
                content={dict.modals.buttons.answer}
                labelPosition="right"
                icon="checkmark"
                positive
                disabled={
                  /* istanbul ignore next */
                  !dirty || !isValid || isSubmitting
                }
                type="submit"
                onClick={onQuestionSubmitClick}
              />
              <Divider hidden />
            </Segment>
          </>
        )
      }}
    </Formik>
  )
}

export default connect((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  remoteData: store.remoteData,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionForm)
