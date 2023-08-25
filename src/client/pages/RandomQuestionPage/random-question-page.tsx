import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Button, Header } from 'semantic-ui-react'

import { useAppContext } from 'client/hooks'
import { Question, QuestionContextModals } from 'client/components'
import { displaySnackBar } from 'client/services'
import { useGetRandomQuestionsIds } from 'client/api'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './random-question-page.module.scss'

const RandomQuestionPage = () => {
  const { t } = useTranslation()

  const [activeIndex, setActiveIndex] = useState<number>(null)
  const [isMakingRequest, setIsMakingRequest] = useState<boolean>(true)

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
        setIsMakingRequest(false)
      }
    },
  })

  useEffect(() => {
    if (activeIndex === null || activeIndex > randomIdsData.data.length - 1) {
      fetchRandomIds()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex])

  const onNextClick = () => {
    if (!isMakingRequest) {
      setIsMakingRequest(true)
      setActiveIndex(activeIndex + 1)
    }
  }

  const questionId = activeIndex !== null ? randomIdsData?.data[activeIndex] : null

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
            loading={isMakingRequest}
            disabled={isInReanswerMode}
          />
          <Question questionId={questionId} />
          <QuestionContextModals questionId={questionId} />
        </Segment>
      )}
    </>
  )
}

export default RandomQuestionPage
