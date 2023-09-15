import { Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import moment from 'moment'

import { IQuestion } from 'atw-shared/utils'
import { DATE_TIME_FORMAT } from 'client/utils'
import { humanizeFromToNow, humanizeDuration } from 'client/services'
import { TData as TQuestionsData } from 'client/api/useGetQuestions/useGetQuestions'

import styles from './details.module.scss'

type Props = {
  question: IQuestion
  questionsData?: TQuestionsData
}

const Details = ({ question, questionsData }: Props) => {
  const { t, i18n } = useTranslation()

  const submittedTimes =
    question?.submittedTimes ||
    questionsData?.data.find(q => q._id.toString() === question?._id.toString())
      ?.submittedTimes

  return (
    <Header as="h5" className={styles.container}>
      <div className={styles.paragraph}>
        <span>
          {t('question.content.creationTimePassed', {
            timePassed: humanizeFromToNow(question?.createdAt, i18n.language),
          })}
        </span>
        <span>
          {t('question.content.creationDateTime', {
            dateTime: moment(question?.createdAt)
              .locale(i18n.language)
              .format(DATE_TIME_FORMAT),
          })}
        </span>
      </div>
      {question?.terminatedAt ? (
        <>
          <div className={styles.paragraph}>
            <span>
              {t('question.content.terminationTimePassed', {
                timePassed: humanizeFromToNow(question?.terminatedAt, i18n.language),
              })}
            </span>
            <span>
              {question?.terminatedAt &&
                t('question.content.terminationDateTime', {
                  dateTime: moment(question?.terminatedAt)
                    .locale(i18n.language)
                    .format(DATE_TIME_FORMAT),
                })}
            </span>
          </div>
          <div className={styles.paragraph}>
            <span>
              {t('question.content.liveFor', {
                time: humanizeDuration(
                  question?.terminatedAt,
                  question?.createdAt,
                  i18n.language
                ),
              })}
            </span>
          </div>
        </>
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
