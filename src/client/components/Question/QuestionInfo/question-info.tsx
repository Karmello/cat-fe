import { Header } from 'semantic-ui-react'
import { useTranslation } from 'react-i18next'
import moment from 'moment'
import { isEmpty } from 'lodash'

import { DATE_TIME_FORMAT } from 'client/utils'
import { passedSince } from 'client/services'
import { useQuestionContext } from 'client/hooks'

import styles from './question-info.module.scss'

const QuestionInfo = () => {
  const { t, i18n } = useTranslation()

  const { currentQuestion, isMakingRequest } = useQuestionContext()

  const hideAnswersCountInfo =
    !currentQuestion.answeredStats || isEmpty(currentQuestion.answeredStats)

  return (
    <div className={styles.textInfoContainerOuter}>
      <div className={styles.textInfoContainerInner}>
        <Header as="h5">
          <div className={styles.textInfoParagraphContainer}>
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
          {currentQuestion.terminatedAt && (
            <div className={styles.textInfoParagraphContainer}>
              <span>
                {t('question.content.terminationTimePassed', {
                  timePassed: passedSince(currentQuestion.terminatedAt, i18n.language),
                })}
              </span>
              <span>
                {t('question.content.terminationDateTime', {
                  dateTime: moment(currentQuestion.terminatedAt)
                    .locale(i18n.language)
                    .format(DATE_TIME_FORMAT),
                })}
              </span>
            </div>
          )}
          <div
            className={styles.textInfoParagraphContainer}
            style={{
              visibility: isMakingRequest || hideAnswersCountInfo ? 'hidden' : 'visible',
            }}
          >
            <span>
              {t('question.content.submittedTimes', {
                count: currentQuestion.submittedTimes,
              })}
            </span>
          </div>
        </Header>
      </div>
    </div>
  )
}

export default QuestionInfo
