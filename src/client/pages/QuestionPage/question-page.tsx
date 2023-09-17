import { lazy } from 'react'
import { useLocation } from 'react-router-dom'
import { Segment } from 'semantic-ui-react'
import qs from 'qs'

import { QuestionContextModals } from 'client/components'

import styles from './question-page.module.scss'

const Question = lazy(() => import('../../components/Question/question'))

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
