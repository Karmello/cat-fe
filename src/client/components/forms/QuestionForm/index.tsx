import React from 'react'
import { connect } from 'react-redux'
import { Dispatch } from 'redux'
import { Formik } from 'formik'
import { Form, Button, Checkbox, Divider, Segment } from 'semantic-ui-react'

import { Filter, IQuestion } from 'shared/utils/index'

import {
  TStore,
  TAnswerQuestionFormValues,
  PageKey,
  FormName,
  TRemoteData,
  TBrowseQuestionsFormValues,
} from 'utils/index'

import { answerQuestionRequest } from 'client/http/index'
import { toggleNoAccessModal, storeUpdatedQuestion } from 'client/store/actions'
import dict from 'dictionary/index'

import initialValues from './initialValues'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
  inputData: IQuestion
  setRefreshListAfterClose?: (refresh: boolean) => void
  children?: (resetForm: () => void) => void
}

const QuestionForm = (props: TProps) => {
  //
  const {
    dispatch,
    remoteData,
    inputData,
    currentPageKey,
    browseQuestionsForm,
    setRefreshListAfterClose,
    children,
  } = props

  const { answers } = inputData
  const { multipleChoice, maxSelectable } = inputData.options

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!remoteData.user || !remoteData.user.active) return dispatch(toggleNoAccessModal(true))
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(inputData, values).then(res => {
      dispatch(storeUpdatedQuestion(res.data))
      if (
        setRefreshListAfterClose &&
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
        if (children) children(resetForm)

        /* istanbul ignore next */
        const onQuestionSubmitClick = () => handleSubmit()

        return (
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
        )
      }}
    </Formik>
  )
}

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  currentPageKey: store.app.currentPageKey,
  browseQuestionsForm: store.form[FormName.BrowseQuestionsForm],
}))(QuestionForm)
