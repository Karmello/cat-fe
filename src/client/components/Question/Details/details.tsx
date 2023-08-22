import { Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import moment from 'moment'

import { DATE_TIME_FORMAT } from 'client/utils'
import { passedSince } from 'client/services'
import { useQuestionContext } from 'client/hooks'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './details.module.scss'

type Props = {
  questionsData?: TQuestionsData
}

const Details = ({ questionsData }: Props) => {
  const { t, i18n } = useTranslation()

  const { currentQuestion } = useQuestionContext()

  const submittedTimes =
    currentQuestion.submittedTimes ||
    questionsData?.data.find(q => q._id.toString() === currentQuestion._id.toString())
      ?.submittedTimes

  return (
    <Header as="h5" className={styles.container}>
      <div className={styles.paragraph}>
        <span>
          {t('question.content.creationTimePassed', {
            timePassed: passedSince(currentQuestion.createdAt, i18n.language),
          })}
        </span>
        <span>
          {t('question.content.creationDateTime', {
            dateTime: moment(currentQuestion.createdAt)
              .locale(i18n.language)
              .format(DATE_TIME_FORMAT),
          })}
        </span>
      </div>
      {currentQuestion.terminatedAt ? (
        <div className={styles.paragraph}>
          <span>
            {t('question.content.terminationTimePassed', {
              timePassed: passedSince(currentQuestion.terminatedAt, i18n.language),
            })}
          </span>
          <span>
            {currentQuestion.terminatedAt &&
              t('question.content.terminationDateTime', {
                dateTime: moment(currentQuestion.terminatedAt)
                  .locale(i18n.language)
                  .format(DATE_TIME_FORMAT),
              })}
          </span>
        </div>
      ) : null}
      {submittedTimes !== undefined ? (
        <div className={styles.paragraph}>
          <span>
            {t('question.content.submittedTimes', {
              count: submittedTimes,
            })}
          </span>
        </div>
      ) : null}
    </Header>
  )
}

export default Details
