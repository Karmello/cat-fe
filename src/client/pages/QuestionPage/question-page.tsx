import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment } from 'semantic-ui-react'
import qs from 'qs'

import { Question } from 'client/components'
import { useGetQuestion } from 'client/api'
import { usePage } from 'client/hooks'

import styles from './question-page.module.scss'

const QuestionPage = () => {
  const { pathname, search } = useLocation()
  const { navigateTo } = usePage()

  const { _id } = qs.parse(search.substring(1))

  const {
    data,
    refetch,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId: String(_id),
    // onError: () => {
    //   navigateTo({ path: '/browse', replaceInHistory: true })
    // },
  })

  useEffect(() => {
    refetch()
  }, [pathname, search, refetch])

  return (
    <Segment raised loading={isLoadingQuestion} className={styles.container}>
      <Question
        data={data?.data[0]}
        isMakingRequest={isFetchingQuestion || !data?.data?.length}
      />
    </Segment>
  )
}

export default QuestionPage
