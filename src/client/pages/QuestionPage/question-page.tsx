import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment, Placeholder } from 'semantic-ui-react'
import qs from 'qs'

import { PageKey } from 'client/utils'
import { Question } from 'client/components'
import { usePage } from 'client/hooks'
import { useGetQuestion } from 'client/api'

const QuestionPage = () => {
  const { getPageByKey } = usePage()
  const { pathname, search } = useLocation()

  const question = useGetQuestion()

  useEffect(() => {
    const pagePath = getPageByKey(PageKey.QuestionPage)
    if (pathname === pagePath.path) {
      const { _id } = qs.parse(search.substring(1))
      if (_id) question.refetch()
    }
  }, [pathname, search])

  if (!question?.data?.data) {
    return (
      <Placeholder fluid style={{ height: '75px' }}>
        <Placeholder.Image rectangular />
      </Placeholder>
    )
  }

  return (
    <Segment raised>
      <Question />
    </Segment>
  )
}

export default QuestionPage
