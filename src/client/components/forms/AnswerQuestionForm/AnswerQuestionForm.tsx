import React, { useEffect, useState } from 'react'
import { connect } from 'react-redux'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider, Button, Icon } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TStore, TAnswerQuestionFormValues, Direction, PageKey } from 'utils/index'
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
  previewMode?: boolean
  inputData: IQuestion
  currentPageKey?: PageKey
  questions?: { count: number }
  onNavigate?: (direction: Direction) => void
}

const AnswerQuestionForm = (props: TProps) => {
  //
  const [isAnswered, setIsAnswered] = useState<boolean>(false)
  const [showColumnChart, setShowColumnChart] = useState<boolean>(false)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

  useEffect(() => {
    setIsAnswered(isQuestionAnswered(props.inputData))
  }, [props.inputData])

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
          setShowColumnChart(false)
          props.onNavigate(Direction.Prev)
        }

        const onNavNextClick = () => {
          resetForm()
          setShowColumnChart(false)
          props.onNavigate(Direction.Next)
        }

        const onToggleStatsClick = () => setShowColumnChart(!showColumnChart)

        const onQuestionSubmitClick = () => handleSubmit()

        return (
          <>
            {!props.previewMode && (
              <>
                <div style={{ display: 'flex' }}>
                  <div>
                    <QuestionOptions
                      makingRequest={makingRequest}
                      setMakingRequest={setMakingRequest}
                      {...props}
                    />
                  </div>
                  <div>
                    {isAnswered && (
                      <div style={{ paddingLeft: '2px' }}>
                        <Button icon onClick={onToggleStatsClick}>
                          {showColumnChart ? (
                            <Icon name="unordered list" />
                          ) : (
                            <Icon name="chart bar" />
                          )}
                        </Button>
                      </div>
                    )}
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
            <div style={{ display: 'flex', alignItems: 'top' }}>
              <div style={{ flex: 1, fontStyle: 'italic' }}>
                <Header>{props.inputData.text}</Header>
                <QuestionStatusIcons inputData={props.inputData} />
              </div>
              {!props.previewMode && (
                <div style={{ paddingLeft: '15px' }}>
                  <UserAvatar customUserId={props.inputData.userId} size="S" />
                </div>
              )}
            </div>
            <Divider />
            {!isAnswered ? (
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
              <QuestionStats inputData={props.inputData} showColumnChart={showColumnChart} />
            )}
          </>
        )
      }}
    </Formik>
  )
}

export default hot(module)(
  connect((store: TStore) => ({
    currentPageKey: store.app.currentPageKey,
    questions: store.remoteData.questions,
  }))(AnswerQuestionForm)
)
