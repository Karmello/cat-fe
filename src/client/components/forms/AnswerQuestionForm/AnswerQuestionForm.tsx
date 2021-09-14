import React, { useState } from 'react'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider, Segment } from 'semantic-ui-react'
import sum from 'lodash/sum'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import { createAnswerRequest, updateAnswerRequest } from 'client/http/index'
import { QuestionOptions, QuestionNavigation, MyDivider } from 'client/components/index'
import { UserAvatar, QuestionStats, QuestionAnswers } from 'client/components/index'
import dict from 'dictionary/index'

import initialValues from './initialValues'

type TProps = {
  inputData: IQuestion
  previewMode?: boolean
  onNavigate?: (direction: Direction) => void
  onModalClose?: () => void
  isFetchingVoting?: boolean
}

let _resetForm

const AnswerQuestionForm = ({
  inputData,
  previewMode,
  onNavigate,
  onModalClose,
  isFetchingVoting,
}: TProps) => {
  //
  const [showColumnChart, setShowColumnChart] = useState<boolean>(true)
  const [makingRequest, setMakingRequest] = useState<boolean>(false)
  const [reanswerMode, setReanswerMode] = useState<boolean>(false)

  const onToggleStatsClick = () => setShowColumnChart(!showColumnChart)

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<any> | any => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    return !reanswerMode
      ? createAnswerRequest(inputData, values)
      : updateAnswerRequest(inputData, values).then(() => {
          setReanswerMode(false)
          _resetForm()
        })
  }

  return (
    <Formik initialValues={initialValues} onSubmit={onSubmit}>
      {({ values, handleSubmit, dirty, isValid, isSubmitting, setFieldValue, resetForm }) => {
        //
        _resetForm = resetForm

        const onQuestionSubmitClick = () => handleSubmit()

        const onNavPrevClick = () => {
          resetForm()
          onNavigate(Direction.Prev)
        }

        const onNavNextClick = () => {
          resetForm()
          onNavigate(Direction.Next)
        }

        return (
          <>
            {!previewMode && (
              <>
                <div style={{ display: 'flex' }}>
                  <div style={{ flex: 1 }}>
                    <QuestionNavigation
                      no={inputData.ui?.no}
                      onNavPrevClick={onNavPrevClick}
                      onNavNextClick={onNavNextClick}
                    />
                  </div>
                  <div>
                    <QuestionOptions
                      inputData={inputData}
                      showColumnChart={showColumnChart}
                      makingRequest={makingRequest}
                      reanswerMode={reanswerMode}
                      setMakingRequest={setMakingRequest}
                      setReanswerMode={setReanswerMode}
                      onToggleStatsClick={onToggleStatsClick}
                      onModalClose={onModalClose}
                    />
                  </div>
                </div>
                <Divider />
              </>
            )}
            <Segment basic>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {!previewMode && (
                  <div style={{ paddingRight: '25px' }}>
                    <UserAvatar customUserId={inputData.creatorId} size="M" />
                  </div>
                )}
                <div style={{ flex: 1 }}>
                  <Header as="h5">
                    <Header style={{ fontStyle: 'italic' }}>{inputData.text}</Header>
                    {!previewMode && (
                      <>
                        <Header.Subheader>
                          {dict.modals.question.content.creationDateInfo(inputData.createdAt)}
                        </Header.Subheader>
                        {inputData.voting && (
                          <>
                            <MyDivider height="5px" />
                            <Header.Subheader>
                              {dict.modals.question.content.numOfVotesInfo(
                                sum(Object.values(inputData.voting.all))
                              )}
                            </Header.Subheader>
                          </>
                        )}
                      </>
                    )}
                  </Header>
                </div>
              </div>
            </Segment>
            {!isFetchingVoting && (
              <>
                <Divider />
                {!inputData.voting || reanswerMode ? (
                  <QuestionAnswers
                    inputData={inputData}
                    previewMode={previewMode}
                    reanswerMode={reanswerMode}
                    isSubmitting={isSubmitting}
                    dirty={dirty}
                    isValid={isValid}
                    setFieldValue={setFieldValue}
                    values={values}
                    onQuestionSubmitClick={onQuestionSubmitClick}
                    onClearClick={_resetForm}
                    makingRequest={makingRequest}
                    setReanswerMode={setReanswerMode}
                  />
                ) : (
                  <QuestionStats inputData={inputData} showColumnChart={showColumnChart} />
                )}
              </>
            )}
          </>
        )
      }}
    </Formik>
  )
}

export default hot(module)(AnswerQuestionForm)
