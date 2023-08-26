import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { Segment, Header } from 'semantic-ui-react'

import { Question, QuestionContextModals } from 'client/components'
import { displaySnackBar } from 'client/services'
import { useGetRandomQuestionsIds } from 'client/api'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './random-question-page.module.scss'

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

  return (
    <div className={styles.container}>
      {!isLoadingRandomIds && !isFetchingRandomIds && !randomIdsData?.data.length ? (
        <div className={styles.nothingToDisplayInfoContainer}>
          <Header
            as="h4"
            content={t('common.info.nothingToDisplay')}
            className={globalStyles.text}
          />
        </div>
      ) : (
        <Segment raised className={styles.questionContainer}>
          <Question questionId={questionId} />
          <QuestionContextModals questionId={questionId} />
        </Segment>
      )}
    </div>
  )
}

export default RandomQuestionPage
