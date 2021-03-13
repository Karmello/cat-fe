import React, { useState } from 'react'
import { Formik } from 'formik'
import { Message, Header, Segment } from 'semantic-ui-react'

import { TAnswerQuestionFormValues, TAnswerQuestionFormProps, Direction } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import { didVote } from 'client/helpers/index'
import { answerQuestionRequest } from 'client/http/index'

import QuestionHeader from './Header/QuestionHeader'
import QuestionStats from './Stats/QuestionStats'
import QuestionForm from './Form/QuestionForm'

import initialValues from './initialValues'

export default (props: TAnswerQuestionFormProps) => {
  //
  const [makingRequest, setMakingRequest] = useState<boolean>(false)
  const [showStats, setShowStats] = useState<boolean>(false)

  let _didVote = false
  if (props.inputData && props.inputData._id) _didVote = didVote(props.inputData)

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(props.inputData, values)
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
        const onNavPrevClick = () => {
          resetForm()
          props.onNavigate(Direction.Prev)
        }

        const onNavNextClick = () => {
          resetForm()
          props.onNavigate(Direction.Next)
        }

        const onToggleStatsClick = () => setShowStats(!showStats)

        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <>
            <Segment attached="top">
              <QuestionHeader
                {...props}
                onNavPrevClick={onNavPrevClick}
                onNavNextClick={onNavNextClick}
                onToggleStatsClick={onToggleStatsClick}
                didVote={_didVote}
              />
            </Segment>
            <Segment attached>
              <div style={{ display: 'flex', alignItems: 'top' }}>
                <div style={{ flex: 1, fontStyle: 'italic', paddingRight: '15px' }}>
                  <Header>{props.inputData.text}</Header>
                  <QuestionStatusArea
                    remoteData={props.remoteData}
                    currentQuestionId={props.inputData._id}
                    inputData={props.inputData}
                  />
                </div>
                <div>
                  <UserAvatar customUserId={props.inputData.userId} size="S" />
                </div>
              </div>
            </Segment>
            <Segment attached="bottom">
              {!_didVote ? (
                <QuestionForm
                  isSubmitting={isSubmitting}
                  setFieldValue={setFieldValue}
                  values={values}
                  onQuestionSubmitClick={onQuestionSubmitClick}
                  {...props}
                />
              ) : (
                <QuestionStats inputData={props.inputData} showStats={showStats} />
              )}
            </Segment>
          </>
        )
      }}
    </Formik>
  )
}
