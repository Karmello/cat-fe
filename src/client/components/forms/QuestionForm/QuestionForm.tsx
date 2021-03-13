import React, { useState } from 'react'
import { Formik } from 'formik'
import { Message, Header, Segment } from 'semantic-ui-react'

import { TAnswerQuestionFormValues, TQuestionProps, Direction } from 'utils/index'
import { UserAvatar } from 'client/components/index'
import { didVote } from 'client/helpers/index'
import { answerQuestionRequest } from 'client/http/index'

import QuestionHeader from './Header/QuestionHeader'
import QuestionFooter from './Footer/QuestionFooter'
import QuestionStats from './Stats/QuestionStats'
import QuestionForm from './Form/QuestionForm'

import initialValues from './initialValues'

export default (props: TQuestionProps) => {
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
            <QuestionHeader
              {...props}
              onNavPrevClick={onNavPrevClick}
              onNavNextClick={onNavNextClick}
            />
            <Message
              info
              content={
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <div>
                    <UserAvatar customUserId={props.inputData.userId} size="S" />
                  </div>
                  <div style={{ fontStyle: 'italic', paddingLeft: '15px' }}>
                    <Header>{props.inputData.text}</Header>
                  </div>
                </div>
              }
              attached
            />
            <Segment attached="bottom">
              {!_didVote ? (
                <QuestionForm
                  isSubmitting={isSubmitting}
                  setFieldValue={setFieldValue}
                  values={values}
                  {...props}
                />
              ) : (
                <QuestionStats inputData={props.inputData} showStats={showStats} />
              )}
              <QuestionFooter
                {...props}
                makingRequest={makingRequest}
                setMakingRequest={setMakingRequest}
                showStats={showStats}
                didVote={_didVote}
                onToggleStatsClick={onToggleStatsClick}
                onQuestionSubmitClick={onQuestionSubmitClick}
                disabled={isSubmitting || makingRequest}
              />
            </Segment>
          </>
        )
      }}
    </Formik>
  )
}
