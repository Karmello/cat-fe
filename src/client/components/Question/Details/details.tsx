import { useTranslation } from 'react-i18next'

import { IQuestion } from 'atw-shared/utils'
import { humanizeFromToNow, humanizeDuration, formatTimestamp } from 'client/services'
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
    <div className={styles.container}>
      <p className={styles.paragraph}>
        <span>
          {t('question.content.creationTimePassed', {
            timePassed: humanizeFromToNow(question?.createdAt, i18n.language),
          })}
        </span>
        <span>
          {t('question.content.creationDateTime', {
            dateTime: formatTimestamp(question?.createdAt, i18n.language),
          })}
        </span>
      </p>
      {question?.terminatedAt ? (
        <>
          <p className={styles.paragraph}>
            <span>
              {t('question.content.terminationTimePassed', {
                timePassed: humanizeFromToNow(question?.terminatedAt, i18n.language),
              })}
            </span>
            <span>
              {question?.terminatedAt &&
                t('question.content.terminationDateTime', {
                  dateTime: formatTimestamp(question?.terminatedAt, i18n.language),
                })}
            </span>
          </p>
          <p className={styles.paragraph}>
            <span>
              {t('question.content.liveFor', {
                time: humanizeDuration(
                  question?.terminatedAt,
                  question?.createdAt,
                  i18n.language
                ),
              })}
            </span>
          </p>
        </>
      ) : null}
      {submittedTimes !== undefined ? (
        <p className={styles.paragraph}>
          <span>
            {t('question.content.submittedTimes', {
              count: submittedTimes,
            })}
          </span>
        </p>
      ) : null}
    </div>
  )
}

export default Details
