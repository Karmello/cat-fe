import { useEffect, lazy } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Header } from 'semantic-ui-react'

import { QuestionContextModals } from 'client/components'
import { displaySnackBar } from 'client/services'
import { Loader } from 'client/ui-building-blocks'
import { useGetRandomQuestionsIds } from 'client/api'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './random-question-page.module.scss'

const Question = lazy(() => import('../../components/Question/question'))

const RandomQuestionPage = () => {
  const { t } = useTranslation()

  const { randomQuestionIndex, setRandomQuestionIndex } = useAppContext()

  const {
    data: randomIdsData,
    refetch: fetchRandomIds,
    isLoading: isLoadingRandomIds,
    isFetching: isFetchingRandomIds,
  } = useGetRandomQuestionsIds({
    onSuccess: data => {
      if (data.data.length) {
        setRandomQuestionIndex(0)
      }
    },
    onError: err => {
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    setRandomQuestionIndex(null)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (
      randomQuestionIndex === null ||
      randomQuestionIndex > randomIdsData?.data.length - 1
    ) {
      fetchRandomIds()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [randomQuestionIndex])

  const questionId =
    randomQuestionIndex !== null ? randomIdsData?.data[randomQuestionIndex] : null

  const displayQuestion =
    !isLoadingRandomIds && !isFetchingRandomIds && randomIdsData?.data?.length > 0

  const nothingToDisplay =
    !isLoadingRandomIds && !isFetchingRandomIds && randomIdsData?.data?.length === 0

  return (
    <Segment raised className={styles.segment}>
      <div className={styles.container}>
        <div style={{ visibility: displayQuestion ? 'visible' : 'hidden' }}>
          <Question questionId={questionId} />
          <QuestionContextModals questionId={questionId} />
        </div>
        <div className={styles.nothingToDisplay}>
          {nothingToDisplay && (
            <Header
              as="h4"
              content={t('common.info.nothingToDisplay')}
              className={globalStyles.text}
            />
          )}
        </div>
        <Loader active={isLoadingRandomIds || isFetchingRandomIds} />
      </div>
    </Segment>
  )
}

export default RandomQuestionPage
