import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { AppSegment } from 'client/ui-building-blocks'
import { Question } from 'client/components'

const QuestionPage = () => {
  const { search } = useLocation()

  const { _id } = qs.parse(search.substring(1))

  return (
    <AppSegment width="large" centered>
      <Question questionId={_id.toString()} />
    </AppSegment>
  )
}

export default QuestionPage
