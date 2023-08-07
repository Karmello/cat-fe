import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header, Segment } from 'semantic-ui-react'
import classNames from 'classnames'

import { Filter, IQuestion } from 'atw-shared/utils'
import { State } from 'client/utils'
import { UserAvatar } from 'client/components'
import { isLoggedIn, passedSince } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './list-item.module.scss'

type Props = {
  activePage: number
  item: IQuestion
  isLoading: boolean
  onItemClick: () => void
}

const ListItem = (props: Props) => {
  const { t, i18n } = useTranslation()

  const { user } = useSelector((state: State) => state.api)
  const { tab } = useSelector((state: State) => state.page.BROWSE_QUESTIONS_PAGE)

  const { item, onItemClick } = props
  const isTerminated = isLoggedIn(user) && item.terminatedAt

  const displayCreatedAtInfo = !item.requestorAnsweredAt && tab !== Filter.Terminated

  const displayTerminatedAtInfo =
    item.terminatedAt && [Filter.Created, Filter.Terminated].includes(tab)

  return (
    <Segment basic className={styles.listItemContainer}>
      <div className={styles.listItem} onClick={onItemClick}>
        <div className={styles.textContainer}>
          <Header
            className={globalStyles.text}
            style={{
              textDecoration: isTerminated ? 'line-through' : 'initial',
              margin: 0,
            }}
            as="h4"
            content={item.text}
          />
          {displayCreatedAtInfo && (
            <div className={classNames(styles.infoContainer, globalStyles.grayText)}>
              {t('question.content.creationTimePassed', {
                timePassed: passedSince(item.createdAt, i18n.language),
              })}
            </div>
          )}
          {item.submittedTimes ? (
            <div className={globalStyles.grayText}>
              {t('question.content.submittedTimes', {
                count: item.submittedTimes,
              })}
            </div>
          ) : null}
          {item.requestorAnsweredAt ? (
            <div className={globalStyles.grayText}>
              {t('question.content.submissionTimePassed', {
                timePassed: passedSince(item.requestorAnsweredAt, i18n.language),
              })}
            </div>
          ) : null}
          {displayTerminatedAtInfo ? (
            <div className={globalStyles.grayText}>
              {t('question.content.terminationTimePassed', {
                timePassed: passedSince(item.terminatedAt, i18n.language),
              })}
            </div>
          ) : null}
        </div>
        <div className={styles.avatarContainer}>
          <UserAvatar userId={item.creatorId.toString()} size="S" />
        </div>
      </div>
    </Segment>
  )
}

export default ListItem
