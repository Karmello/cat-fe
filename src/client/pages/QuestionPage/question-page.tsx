import { useLocation } from 'react-router-dom'
import { Segment } from 'client/semantic-imports'
import qs from 'qs'

import { Question, QuestionContextModals } from 'client/components'

import styles from './question-page.module.scss'

const QuestionPage = () => {
  const { search } = useLocation()

  const { _id } = qs.parse(search.substring(1))

  return (
    <Segment raised className={styles.container}>
      <Question questionId={_id.toString()} />
      <QuestionContextModals questionId={_id.toString()} />
    </Segment>
  )
}

export default QuestionPage
