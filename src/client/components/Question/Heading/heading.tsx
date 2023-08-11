import { Header, Segment, Label } from 'semantic-ui-react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'
import moment from 'moment'

import { AccountStatus, IQuestion } from 'atw-shared/utils'
import { State, DATE_TIME_FORMAT, DEFAULT_THEME } from 'client/utils'
import { UserAvatar } from 'client/components'
import { isLoggedIn, passedSince, getLocalLastUserConfig } from 'client/services'
import { useGetQuestionCategories } from 'client/api'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './heading.module.scss'

import surveySubmitImgLight from 'src/client/assets/survey-submit-light.png'
import surveySubmitImgDark from 'src/client/assets/survey-submit-dark.png'
import surveyAnsweredImgLight from 'src/client/assets/survey-answered-light.png'
import surveyAnsweredImgDark from 'src/client/assets/survey-answered-dark.png'

type Props = {
  data: IQuestion
  isFetching: boolean
  isLoading: boolean
  isInReanswerMode: boolean
}

const surveySubmitImg = {
  light: surveySubmitImgLight,
  dark: surveySubmitImgDark,
}

const surveyAnsweredImg = {
  light: surveyAnsweredImgLight,
  dark: surveyAnsweredImgDark,
}

const Heading = ({ data, isFetching, isLoading, isInReanswerMode }: Props) => {
  const { t, i18n } = useTranslation()

  const { accountStatus } = useSelector((state: State) => state.app)
  const { user } = useSelector((state: State) => state.api)

  const { data: questionCategories } = useGetQuestionCategories({})

  const hideAnswersCountInfo = !data.answeredStats || isEmpty(data.answeredStats)
  const isTerminated = isLoggedIn(user) && data.terminatedAt

  const onAvatarClick = () => {
    window.open('/profile?_id=' + data.creatorId, '_blank')
  }

  const currentTheme = getLocalLastUserConfig().theme || DEFAULT_THEME

  return (
    <Segment basic>
      <div className={styles.infoSection}>
        <div>
          <div className={styles.categoriesContainer}>
            {questionCategories &&
              data.categories?.map(categoryId => (
                <Label
                  key={categoryId}
                  content={
                    questionCategories[i18n.language.toLowerCase()].find(
                      c => c.key === categoryId
                    ).text
                  }
                  size="large"
                  className={globalStyles.categoryChip}
                />
              ))}
          </div>
        </div>
        <div>
          <UserAvatar
            userId={String(data.creatorId)}
            size="M"
            onClick={accountStatus !== AccountStatus.UNKNOWN && onAvatarClick}
          />
        </div>
      </div>
      <div className={styles.textInfoContainerOuter}>
        <div className={styles.textInfoContainerInner}>
          <Header as="h5">
            <div className={styles.textInfoParagraphContainer}>
              <span>
                {t('question.content.creationTimePassed', {
                  timePassed: passedSince(data.createdAt, i18n.language),
                })}
              </span>
              <span>
                {t('question.content.creationDateTime', {
                  dateTime: moment(data.createdAt)
                    .locale(i18n.language)
                    .format(DATE_TIME_FORMAT),
                })}
              </span>
            </div>
            {data.terminatedAt && (
              <div className={styles.textInfoParagraphContainer}>
                <span>
                  {t('question.content.terminationTimePassed', {
                    timePassed: passedSince(data.terminatedAt, i18n.language),
                  })}
                </span>
                <span>
                  {t('question.content.terminationDateTime', {
                    dateTime: moment(data.terminatedAt)
                      .locale(i18n.language)
                      .format(DATE_TIME_FORMAT),
                  })}
                </span>
              </div>
            )}
            <div
              className={styles.textInfoParagraphContainer}
              style={{
                visibility: isLoading || hideAnswersCountInfo ? 'hidden' : 'visible',
              }}
            >
              <span>
                {t('question.content.submittedTimes', {
                  count: data.submittedTimes,
                })}
              </span>
            </div>
          </Header>
        </div>
      </div>
      <div className={styles.questionTextContainer}>
        <Header
          as="h3"
          className={styles.questionTextHeader}
          style={{ textDecoration: isTerminated ? 'line-through' : 'initial' }}
        >
          {data.text}
        </Header>
        <div
          className={styles.surveyImgContainer}
          style={{
            display:
              !isFetching &&
              !isInReanswerMode &&
              (!data?.answeredStats || isEmpty(data?.answeredStats))
                ? 'initial'
                : 'none',
          }}
        >
          <img src={surveySubmitImg[currentTheme]} className={styles.surveySubmitImg} />
        </div>
        <div
          className={styles.surveyImgContainer}
          style={{
            display:
              !isFetching &&
              !isInReanswerMode &&
              data?.answeredStats &&
              !isEmpty(data?.answeredStats) &&
              data?.answeredStats.byRequestor.length > 0
                ? 'initial'
                : 'none',
          }}
        >
          <img
            src={surveyAnsweredImg[currentTheme]}
            className={styles.surveyAnsweredImg}
          />
        </div>
      </div>
    </Segment>
  )
}

export default Heading
