import React, { useState } from 'react'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils'
import { TAnswerQuestionFormValues, Direction, PageKey } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import { didVote as _didVote } from 'client/helpers/index'
import { answerQuestionRequest } from 'client/http/index'

import QuestionHeader from './Header/QuestionHeader'
import QuestionStats from './Stats/QuestionStats'
import QuestionForm from './Form/QuestionForm'

import initialValues from './initialValues'

type TProps = {
  no?: number
  previewMode?: boolean
  inputData: IQuestion
  currentPageKey?: PageKey
  onNavigate?: (direction: Direction) => void
}

const AnswerQuestionForm = (props: TProps) => {
  //
  const [makingRequest, setMakingRequest] = useState<boolean>(false)
  const [showColumnChart, setShowColumnChart] = useState<boolean>(false)
  const [didVote, setDidVote] = useState<boolean>(
    props.inputData && props.inputData._id ? _didVote(props.inputData) : false
  )

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return new Promise((resolve, reject) => {
      answerQuestionRequest(props.inputData, values).then(
        res => {
          setDidVote(true)
          resolve(res)
        },
        err => {
          setDidVote(false)
          reject(err)
        }
      )
    })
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
                <QuestionHeader
                  didVote={didVote}
                  showColumnChart={showColumnChart}
                  makingRequest={makingRequest}
                  setMakingRequest={setMakingRequest}
                  onNavPrevClick={onNavPrevClick}
                  onNavNextClick={onNavNextClick}
                  onToggleStatsClick={onToggleStatsClick}
                  {...props}
                />
                <Divider />
              </>
            )}
            <div style={{ display: 'flex', alignItems: 'top' }}>
              <div style={{ flex: 1, fontStyle: 'italic' }}>
                <Header>{props.inputData.text}</Header>
                <QuestionStatusArea inputData={props.inputData} />
              </div>
              {!props.previewMode && (
                <div style={{ paddingLeft: '15px' }}>
                  <UserAvatar customUserId={props.inputData.userId} size="S" />
                </div>
              )}
            </div>
            <Divider />
            {!didVote ? (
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
              <QuestionStats inputData={props.inputData} showColumnChart={showColumnChart} />
            )}
          </>
        )
      }}
    </Formik>
  )
}

export default hot(module)(AnswerQuestionForm)
