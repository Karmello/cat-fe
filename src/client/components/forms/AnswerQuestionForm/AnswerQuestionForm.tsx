import React, { useState } from 'react'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TAnswerQuestionFormValues, Direction, TRemoteData, PageKey, TModal } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import { didVote } from 'client/helpers/index'
import { answerQuestionRequest } from 'client/http/index'

import QuestionHeader from './Header/QuestionHeader'
import QuestionStats from './Stats/QuestionStats'
import QuestionForm from './Form/QuestionForm'

import initialValues from './initialValues'

type TProps = {
  no?: number
  disableForm?: boolean
  inputData: IQuestion
  remoteData?: TRemoteData
  modal?: TModal
  currentPageKey?: PageKey
  onNavigate?: (direction: Direction) => void
}

const AnswerQuestionForm = (props: TProps) => {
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
          setShowStats(false)
          props.onNavigate(Direction.Prev)
        }

        const onNavNextClick = () => {
          resetForm()
          setShowStats(false)
          props.onNavigate(Direction.Next)
        }

        const onToggleStatsClick = () => setShowStats(!showStats)

        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <>
            <QuestionHeader
              didVote={_didVote}
              showStats={showStats}
              makingRequest={makingRequest}
              setMakingRequest={setMakingRequest}
              onNavPrevClick={onNavPrevClick}
              onNavNextClick={onNavNextClick}
              onToggleStatsClick={onToggleStatsClick}
              {...props}
            />
            <Divider />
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
            <Divider />
            {!_didVote ? (
              <QuestionForm
                isSubmitting={isSubmitting}
                dirty={dirty}
                isValid={isValid}
                setFieldValue={setFieldValue}
                values={values}
                onQuestionSubmitClick={onQuestionSubmitClick}
                {...props}
              />
            ) : (
              <QuestionStats inputData={props.inputData} showStats={showStats} />
            )}
          </>
        )
      }}
    </Formik>
  )
}

export default hot(module)(AnswerQuestionForm)
