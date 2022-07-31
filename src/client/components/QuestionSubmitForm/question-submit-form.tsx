import React, { useState } from 'react'
import { Formik } from 'formik'
import { Header, Divider, Segment } from 'semantic-ui-react'

import { TQuestionSubmitFormValues } from 'utils/index'
import { createAnswerRequest, updateAnswerRequest } from 'client/http/index'
import { MyDivider, UserAvatar } from 'client/components/index'
import { useStoreData } from 'client/hooks'
import dict from 'dictionary/index'

import Answers from './answers'
import QuestionStats from './QuestionStats/question-stats'

import initialValues from './initialValues'

let _resetForm

const QuestionSubmitForm = () => {
  //
  const [reanswerMode, setReanswerMode] = useState<boolean>(false)

  const {
    remoteData: { question },
  } = useStoreData()

  if (!question) return null

  const onSubmit = (values: TQuestionSubmitFormValues): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (reanswerMode) {
      updateAnswerRequest(question, values).then(() => {
        setReanswerMode(false)
        _resetForm()
      })
    } else {
      createAnswerRequest(question, values).catch(() => {
        _resetForm()
      })
    }
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
        _resetForm = resetForm

        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <>
            <Segment basic>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ paddingRight: '25px' }}>
                  <UserAvatar customUserId={String(question.creatorId)} size="M" />
                </div>
                <div style={{ flex: 1 }}>
                  <Header as="h5">
                    <Header style={{ fontStyle: 'italic' }}>{question.text}</Header>
                    <Header.Subheader>
                      {dict.modals.question.content.creationDateInfo(question.createdAt)}
                    </Header.Subheader>
                    {question.voting && (
                      <>
                        <MyDivider height="5px" />
                        <Header.Subheader>
                          {dict.modals.question.content.numOfVotesInfo(question.voting.answersCount)}
                        </Header.Subheader>
                      </>
                    )}
                  </Header>
                </div>
              </div>
            </Segment>
            <Divider />
            {!question.voting || reanswerMode ? (
              <Answers
                inputData={question}
                reanswerMode={reanswerMode}
                isSubmitting={isSubmitting}
                dirty={dirty}
                isValid={isValid}
                setFieldValue={setFieldValue}
                values={values}
                onQuestionSubmitClick={onQuestionSubmitClick}
                onClearClick={_resetForm}
                setReanswerMode={setReanswerMode}
              />
            ) : (
              <QuestionStats inputData={question} />
            )}
          </>
        )
      }}
    </Formik>
  )
}

export default QuestionSubmitForm
