import { Header, Segment, Label } from 'semantic-ui-react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import isEmpty from 'lodash/isEmpty'
import moment from 'moment'

import { AccountStatus, IQuestion } from 'atw-shared/utils'
import { State, DATE_TIME_FORMAT } from 'client/utils'
import { UserAvatar } from 'client/components'
import { isLoggedIn, passedSince } from 'client/services'
import { useGetQuestionCategories } from 'client/api'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './heading.module.scss'

type Props = {
  data: IQuestion
}

const Heading = ({ data }: Props) => {
  const { t, i18n } = useTranslation()

  const { accountStatus } = useSelector((state: State) => state.app)
  const { user } = useSelector((state: State) => state.api)

  const { data: questionCategories } = useGetQuestionCategories({})

  const hideAnswersCountInfo = !data?.meta?.voting || isEmpty(data.meta?.voting)
  const isTerminated = isLoggedIn(user) && data.terminatedAt

  const onAvatarClick = () => {
    window.open('/profile?_id=' + data.creatorId, '_blank')
  }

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
                {!hideAnswersCountInfo && (
                  <div className={styles.textInfoParagraphContainer}>
                    <span>
                      {t('question.content.numOfVotesInfo', {
                        count: data.meta?.voting?.answersCount,
                      })}
                    </span>
                  </div>
                )}
              </Header>
            </div>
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
      <Header
        as="h3"
        className={styles.questionTextHeader}
        style={{ textDecoration: isTerminated ? 'line-through' : 'initial' }}
      >
        {data.text}
      </Header>
    </Segment>
  )
}

export default Heading
