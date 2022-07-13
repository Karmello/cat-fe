import React, { useState } from 'react'
import { hot } from 'react-hot-loader'
import { Formik } from 'formik'
import { Header, Divider, Segment } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TAnswerQuestionFormValues, Direction } from 'utils/index'
import { createAnswerRequest, updateAnswerRequest } from 'client/http/index'
import { MyDivider } from 'client/components/index'
import { UserAvatar } from 'client/components/index'
import dict from 'dictionary/index'

import QuestionAnswers from './question-answers'
import QuestionNavigation from './question-navigation'
import QuestionOptions from './QuestionOptions'
import QuestionStats from './QuestionStats'

import initialValues from './initialValues'

type TProps = {
  no?: number
  inputData: IQuestion
  previewMode?: boolean
  onNavigate?: (direction: Direction) => void
  onModalClose?: () => void
  onRefreshClick?: () => void
  isFetchingVoting?: boolean
}

let _resetForm

const AnswerQuestionForm = ({
  no,
  inputData,
  previewMode,
  onNavigate,
  onModalClose,
  onRefreshClick,
  isFetchingVoting,
}: TProps) => {
  //
  const [makingRequest, setMakingRequest] = useState<boolean>(false)
  const [reanswerMode, setReanswerMode] = useState<boolean>(false)

  const onSubmit = (values: TAnswerQuestionFormValues): Promise<unknown> => {
    if (!values.answer && !values.answers.some(item => item.selected)) return
    if (reanswerMode) {
      updateAnswerRequest(inputData, values).then(() => {
        setReanswerMode(false)
        _resetForm()
      })
    } else {
      createAnswerRequest(inputData, values).catch(() => {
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
                    <QuestionNavigation no={no} onNavPrevClick={onNavPrevClick} onNavNextClick={onNavNextClick} />
                  </div>
                  <div>
                    <QuestionOptions
                      inputData={inputData}
                      makingRequest={makingRequest}
                      reanswerMode={reanswerMode}
                      setMakingRequest={setMakingRequest}
                      setReanswerMode={setReanswerMode}
                      onModalClose={onModalClose}
                      onRefreshClick={onRefreshClick}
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
                    <UserAvatar customUserId={String(inputData.creatorId)} size="M" />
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
                              {dict.modals.question.content.numOfVotesInfo(inputData.voting.answersCount)}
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
                  <QuestionStats inputData={inputData} />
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
