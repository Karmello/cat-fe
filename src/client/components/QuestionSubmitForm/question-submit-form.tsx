import React from 'react'
import { Formik, FormikProps } from 'formik'
import { Header, Divider, Segment } from 'semantic-ui-react'

import { TQuestionSubmitFormValues } from 'client/utils'
import { createAnswerRequest, updateAnswerRequest } from 'client/http'
import { MyDivider, UserAvatar } from 'client/components'
import { useStoreData, useCurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

import Answers from './answers'
import QuestionStats from './QuestionStats/question-stats'
import initialValues from './initialValues'

const QuestionSubmitForm = () => {
  //
  const { isInReanswerMode, setIsInReanswerMode } = useCurrentQuestionContext()

  const {
    remoteData: { question },
  } = useStoreData()

  if (!question) return null

  const onSubmit = (values: TQuestionSubmitFormValues, { resetForm }): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (isInReanswerMode) {
      updateAnswerRequest(question, values).then(() => {
        setIsInReanswerMode(false)
        resetForm()
      })
    } else {
      createAnswerRequest(question, values).catch(() => {
        resetForm()
      })
    }
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {(formikProps: FormikProps<TQuestionSubmitFormValues>) => {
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
                          {dict.modals.question.content.numOfVotesInfo(
                            question.voting.answersCount
                          )}
                        </Header.Subheader>
                      </>
                    )}
                  </Header>
                </div>
              </div>
            </Segment>
            <Divider />
            {!question.voting || isInReanswerMode ? (
              <Answers formikProps={formikProps} />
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
