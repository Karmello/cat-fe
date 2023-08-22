import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment } from 'semantic-ui-react'
import qs from 'qs'

import { Question } from 'client/components'
import { useGetQuestion } from 'client/api'
import { displaySnackBar } from 'client/services'
import { useQuestionContext } from 'client/hooks'

import styles from './question-page.module.scss'

const QuestionPage = () => {
  const { pathname, search } = useLocation()

  const { setCurrentQuestion } = useQuestionContext()

  const { _id } = qs.parse(search.substring(1))

  const {
    data: questionData,
    refetch: fetchQuestion,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId: String(_id),
  })

  useEffect(() => {
    fetchQuestion().then(res => {
      if (res.isSuccess) {
        setCurrentQuestion(res.data.data[0])
      } else {
        setCurrentQuestion(null)
        if (res.error?.msg) {
          displaySnackBar(res.error.msg)
        }
      }
    })
  }, [pathname, search, fetchQuestion, setCurrentQuestion])

  return (
    <Segment raised loading={isLoadingQuestion} className={styles.container}>
      <Question
        question={questionData?.data[0]}
        isMakingRequest={isFetchingQuestion || !questionData?.data?.length}
      />
    </Segment>
  )
}

export default QuestionPage
