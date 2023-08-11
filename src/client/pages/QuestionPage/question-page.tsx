import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment } from 'semantic-ui-react'
import qs from 'qs'

import { Question } from 'client/components'
import { useGetQuestion } from 'client/api'
import { displaySnackBar } from 'client/services'
import { QuestionContextProvider } from 'client/hooks'

import styles from './question-page.module.scss'

const QuestionPage = () => {
  const { pathname, search } = useLocation()

  const { _id } = qs.parse(search.substring(1))

  const {
    data,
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
      }
    })
  }, [pathname, search, fetchQuestion])

  return (
    <Segment raised loading={isLoadingQuestion} className={styles.container}>
      <QuestionContextProvider>
        <Question
          data={data?.data[0]}
          isMakingRequest={isFetchingQuestion || !data?.data?.length}
        />
      </QuestionContextProvider>
    </Segment>
  )
}

export default QuestionPage
