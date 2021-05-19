import React, { useState } from 'react'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import { createAnswerRequest } from 'client/http/index'
import { QuestionOptions, QuestionNavigation } from 'client/components/index'
import { wasQuestionAnsweredByAuthUser } from 'client/helpers/index'

import {
  UserAvatar,
  QuestionStatusIcons,
  QuestionStats,
  QuestionAnswers,
} from 'client/components/index'

import initialValues from './initialValues'

type TProps = {
  inputData: IQuestion
  no?: number
  previewMode?: boolean
  onNavigate?: (direction: Direction) => void
}

const AnswerQuestionForm = ({ inputData, no, previewMode, onNavigate }: TProps) => {
  //
  const [showColumnChart, setShowColumnChart] = useState<boolean>(false)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const onToggleStatsClick = () => setShowColumnChart(!showColumnChart)

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return createAnswerRequest(inputData, values)
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
        const onQuestionSubmitClick = () => handleSubmit()

        const onNavPrevClick = () => {
          resetForm()
          setShowColumnChart(false)
          onNavigate(Direction.Prev)
        }

        const onNavNextClick = () => {
          resetForm()
          setShowColumnChart(false)
          onNavigate(Direction.Next)
        }

        return (
          <>
            {!previewMode && (
              <>
                <div style={{ display: 'flex' }}>
                  <div>
                    <QuestionOptions
                      inputData={inputData}
                      showColumnChart={showColumnChart}
                      makingRequest={makingRequest}
                      setMakingRequest={setMakingRequest}
                      onToggleStatsClick={onToggleStatsClick}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <QuestionNavigation
                      no={no}
                      onNavPrevClick={onNavPrevClick}
                      onNavNextClick={onNavNextClick}
                    />
                  </div>
                </div>
                <Divider />
              </>
            )}
            <Segment basic>
              <div style={{ display: 'flex', alignItems: 'top' }}>
                <div style={{ flex: 1, fontStyle: 'italic' }}>
                  <Header>{inputData.text}</Header>
                  {!previewMode && (
                    <QuestionStatusIcons
                      inputData={inputData}
                      isFollowedByAuthUser={inputData.meta.isFollowedByAuthUser}
                    />
                  )}
                </div>
                {!previewMode && (
                  <div style={{ paddingLeft: '15px' }}>
                    <UserAvatar customUserId={inputData.creatorId} size="S" />
                  </div>
                )}
              </div>
            </Segment>
            <Divider />
            {!wasQuestionAnsweredByAuthUser(inputData) ? (
              <QuestionAnswers
                inputData={inputData}
                previewMode={previewMode}
                isSubmitting={isSubmitting}
                dirty={dirty}
                isValid={isValid}
                setFieldValue={setFieldValue}
                values={values}
                onQuestionSubmitClick={onQuestionSubmitClick}
                makingRequest={makingRequest}
              />
            ) : (
              <QuestionStats inputData={inputData} showColumnChart={showColumnChart} />
            )}
          </>
        )
      }}
    </Formik>
  )
}

export default hot(module)(AnswerQuestionForm)
