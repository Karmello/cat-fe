import React, { useEffect, useState } from 'react'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import { isQuestionAnswered } from 'client/helpers/index'
import { answerQuestionRequest } from 'client/http/index'
import { QuestionOptions, QuestionNavigation } from 'client/components/index'

import {
  UserAvatar,
  QuestionStatusIcons,
  QuestionStats,
  QuestionAnswers,
} from 'client/components/index'

import initialValues from './initialValues'

type TProps = {
  no?: number
  inputData: IQuestion
  previewMode?: boolean
  onNavigate?: (direction: Direction) => void
}

const AnswerQuestionForm = (props: TProps) => {
  //
  const { inputData, previewMode, onNavigate } = props

  const [showColumnChart, setShowColumnChart] = useState<boolean>(false)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return answerQuestionRequest(inputData, values)
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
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

        const onToggleStatsClick = () => setShowColumnChart(!showColumnChart)

        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <>
            {!previewMode && (
              <>
                <div style={{ display: 'flex' }}>
                  <div>
                    <QuestionOptions
                      showColumnChart={showColumnChart}
                      makingRequest={makingRequest}
                      setMakingRequest={setMakingRequest}
                      onToggleStatsClick={onToggleStatsClick}
                      {...props}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <QuestionNavigation
                      onNavPrevClick={onNavPrevClick}
                      onNavNextClick={onNavNextClick}
                      {...props}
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
                  {!previewMode && <QuestionStatusIcons inputData={inputData} />}
                </div>
                {!previewMode && (
                  <div style={{ paddingLeft: '15px' }}>
                    <UserAvatar customUserId={inputData.userId} size="S" />
                  </div>
                )}
              </div>
            </Segment>
            <Divider />
            {!isQuestionAnswered(inputData) ? (
              <QuestionAnswers
                isSubmitting={isSubmitting}
                dirty={dirty}
                isValid={isValid}
                setFieldValue={setFieldValue}
                values={values}
                onQuestionSubmitClick={onQuestionSubmitClick}
                {...props}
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
