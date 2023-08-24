import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment } from 'semantic-ui-react'
import qs from 'qs'

import { Question, QuestionContextModals } from 'client/components'
import { useGetQuestion } from 'client/api'
import { usePage } from 'client/hooks'
import { displaySnackBar } from 'client/services'

import styles from './question-page.module.scss'

const QuestionPage = () => {
  const { search } = useLocation()

  const { navigateTo } = usePage()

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
      if (res.isError && res.error?.msg) {
        displaySnackBar(res.error.msg)
        setTimeout(() => {
          navigateTo({ path: '/home' })
        })
      }
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search])

  return (
    <Segment raised className={styles.container}>
      <Question
        question={questionData?.data[0]}
        isLoadingQuestion={isLoadingQuestion}
        isFetchingQuestion={isFetchingQuestion}
      />
      <QuestionContextModals questionId={questionData?.data[0]._id.toString()} />
    </Segment>
  )
}

export default QuestionPage
