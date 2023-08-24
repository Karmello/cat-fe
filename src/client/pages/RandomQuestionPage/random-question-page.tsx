import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Button, Header } from 'semantic-ui-react'

import { useAppContext } from 'client/hooks'
import { useGetRandomQuestionsIds, useGetQuestion } from 'client/api'
import { Question, QuestionContextModals } from 'client/components'
import { displaySnackBar } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './random-question-page.module.scss'

const RandomQuestionPage = () => {
  const { t } = useTranslation()
  const [activeIndex, setActiveIndex] = useState<number>(null)

  const { isInReanswerMode } = useAppContext()

  const {
    data: randomIdsData,
    refetch: fetchRandomIds,
    isLoading: isLoadingRandomIds,
    isFetching: isFetchingRandomIds,
  } = useGetRandomQuestionsIds({
    onSuccess: data => {
      if (data.data.length) {
        setActiveIndex(0)
      }
    },
    onError: err => {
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
      fetchRandomIds()
    } else if (activeIndex < randomIdsData?.data.length) {
      fetchQuestion()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex])

  const onNextClick = () => {
    if (!isFetchingQuestion) {
      setActiveIndex(activeIndex + 1)
    }
  }

  return (
    <>
      {!isLoadingRandomIds && !isFetchingRandomIds && !randomIdsData?.data.length ? (
        <div className={styles.nothingToDisplayInfoContainer}>
          <Header
            as="h4"
            content={t('common.info.nothingToDisplay')}
            className={globalStyles.text}
          />
        </div>
      ) : (
        <Segment raised className={styles.container}>
          <Button
            id="question-nav-next"
            icon="arrow right"
            floated="right"
            onClick={onNextClick}
            className={globalStyles.secondaryBtn}
            disabled={isInReanswerMode || isFetchingRandomIds || isLoadingQuestion}
            loading={isFetchingQuestion && !isLoadingQuestion}
          />
          <Question
            question={questionData?.data[0]}
            isLoadingQuestion={isFetchingRandomIds || isLoadingQuestion}
            isFetchingQuestion={isFetchingRandomIds || isFetchingQuestion}
          />
          <QuestionContextModals questionId={questionData?.data[0]._id.toString()} />
        </Segment>
      )}
    </>
  )
}

export default RandomQuestionPage
