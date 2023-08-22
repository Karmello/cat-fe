import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Button, Header } from 'semantic-ui-react'

import { useGetRandomQuestionsIds, useGetQuestion } from 'client/api'
import { Question, Loader } from 'client/components'
import { displaySnackBar } from 'client/services'

import DeleteQuestionModal from 'client/components/Question/DeleteQuestionModal/delete-question-modal'
import TerminateQuestionModal from 'client/components/Question/TerminateQuestionModal/terminate-question-modal'
import ReportQuestionModal from 'client/components/Question/ReportQuestionModal/report-question-modal'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './random-question-page.module.scss'

const RandomQuestionPage = () => {
  const { t } = useTranslation()
  const [activeIndex, setActiveIndex] = useState<number>(null)
  const [isMakingRequest, setIsMakingRequest] = useState<boolean>(true)
  const [isInitialRequest, setIsInitialRequest] = useState<boolean>(true)

  const { data: randomIdsData, refetch: fetchRandomIds } = useGetRandomQuestionsIds({
    onSuccess: data => {
      if (data.data.length) {
        setActiveIndex(0)
      } else {
        setIsMakingRequest(false)
      }
    },
    onError: err => {
      setIsMakingRequest(false)
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  const {
    data: questionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId: randomIdsData?.data[activeIndex],
  })

  useEffect(() => {
    if (activeIndex === null || activeIndex > randomIdsData.data.length - 1) {
      setIsMakingRequest(true)
      fetchRandomIds()
    } else if (activeIndex < randomIdsData?.data.length) {
      setIsMakingRequest(true)
      fetchQuestion().then(() => {
        setIsMakingRequest(false)
        setIsInitialRequest(false)
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex])

  const onNextClick = () => {
    if (isMakingRequest) return
    setActiveIndex(activeIndex + 1)
  }

  return (
    <Segment raised className={styles.container}>
      {!isMakingRequest && !randomIdsData?.data.length ? (
        <div className={styles.nothingToDisplayInfoContainer}>
          <Header
            as="h4"
            content={t('common.info.nothingToDisplay')}
            className={globalStyles.text}
          />
        </div>
      ) : (
        <>
          <Button
            id="question-nav-next"
            icon="arrow right"
            floated="right"
            onClick={onNextClick}
            className={globalStyles.secondaryBtn}
            disabled={isLoadingQuestion}
          />
          <Question
            question={questionData?.data[0]}
            isMakingRequest={isMakingRequest || isFetchingQuestion}
          />
          <DeleteQuestionModal questionId={questionData?.data[0]._id.toString()} />
          <TerminateQuestionModal questionId={questionData?.data[0]._id.toString()} />
          <ReportQuestionModal questionId={questionData?.data[0]._id.toString()} />
        </>
      )}
      <Loader active={isMakingRequest && isInitialRequest} />
    </Segment>
  )
}

export default RandomQuestionPage
