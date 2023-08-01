import { useEffect, useState, useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Button, Header } from 'semantic-ui-react'

import { Filter } from 'atw-shared/utils'
import { useGetRandomQuestionsIds, useGetQuestion } from 'client/api'
import { Question } from 'client/components'
import { useSnackBar } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './random-question-page.module.scss'

const RandomQuestionPage = () => {
  const { t } = useTranslation()
  const { displaySnackBar } = useSnackBar()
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
    setActiveIndex(activeIndex + 1)
  }

  const noItemsMsg = useMemo(() => {
    return t('questionsList.noItemsMsgs', { returnObjects: true })[Filter.NotAnswered]
  }, [t])

  return (
    <Segment
      raised
      loading={isMakingRequest && isInitialRequest}
      className={styles.container}
    >
      {!isMakingRequest && !randomIdsData?.data.length ? (
        <div className={styles.nothingToDisplayInfoContainer}>
          <Header as="h4" content={noItemsMsg} className={globalStyles.text} />
        </div>
      ) : (
        <>
          <Button
            id="question-nav-next"
            icon="arrow right"
            floated="right"
            onClick={onNextClick}
            className={globalStyles.secondaryBtn}
          />
          <Question
            isMakingRequest={isMakingRequest || isFetchingQuestion}
            data={questionData?.data[0]}
          />
        </>
      )}
    </Segment>
  )
}

export default RandomQuestionPage
