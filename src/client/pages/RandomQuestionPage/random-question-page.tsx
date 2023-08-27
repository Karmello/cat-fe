import { useEffect } from 'react'
import { Segment } from 'semantic-ui-react'

import { Question, QuestionContextModals } from 'client/components'
import { displaySnackBar } from 'client/services'
import { Loader } from 'client/ui-building-blocks'
import { useGetRandomQuestionsIds } from 'client/api'
import { useAppContext } from 'client/hooks'

import styles from './random-question-page.module.scss'

const RandomQuestionPage = () => {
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
    <>
      <Segment raised className={styles.questionContainer}>
        <Question questionId={questionId} />
        <QuestionContextModals questionId={questionId} />
        <Loader active={isLoadingRandomIds || isFetchingRandomIds} />
      </Segment>
    </>
  )
}

export default RandomQuestionPage
