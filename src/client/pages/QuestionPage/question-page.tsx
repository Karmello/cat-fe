import { useLocation } from 'react-router-dom'
import qs from 'qs'

import { Question } from 'client/components'

import styles from './question-page.module.scss'

const QuestionPage = () => {
  const { search } = useLocation()

  const { _id } = qs.parse(search.substring(1))

  return (
    <div className={styles.container}>
      <Question questionId={_id.toString()} />
    </div>
  )
}

export default QuestionPage
