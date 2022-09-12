import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment, Placeholder } from 'semantic-ui-react'
import qs from 'qs'

import { Question } from 'client/components'
import { useGetQuestion } from 'client/api'
import { useSnackBar, usePage } from 'client/hooks'

const QuestionPage = () => {
  const { pathname, search } = useLocation()
  const { displaySnackBar } = useSnackBar()
  const { navigateTo } = usePage()

  const { _id } = qs.parse(search.substring(1))

  const {
    data,
    refetch,
    isLoading: isLoadingQuestion,
    isFetching: isFetchingQuestion,
  } = useGetQuestion({
    questionId: String(_id),
    onError: err => {
      navigateTo({ path: '/browse', replaceInHistory: true })
      if (err?.msg) {
        displaySnackBar(err.msg)
      }
    },
  })

  useEffect(() => {
    refetch()
  }, [pathname, search, refetch])

  if (!data?.data?.length) {
    return (
      <Placeholder fluid style={{ height: '75px' }}>
        <Placeholder.Image rectangular />
      </Placeholder>
    )
  }

  return (
    <Segment raised>
      <Question
        data={data.data[0]}
        isMakingRequest={isLoadingQuestion || isFetchingQuestion}
      />
    </Segment>
  )
}

export default QuestionPage
