import { useLayoutEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'

import { Filter, IQuestion } from 'atw-shared/utils'
import { Size } from 'client/utils'
import { UserAvatar } from 'client/components'
import { humanizeFromToNow } from 'client/services'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './question-list-item.module.scss'
import { AppHeader } from 'client/ui-building-blocks'

type Props = {
  activePage: number
  item: IQuestion
  isFetching: boolean
  onItemClick: () => void
}

const QuestionListItem = (props: Props) => {
  const { t, i18n } = useTranslation()

  const [displayCreatedAtInfo, setDisplayCreatedAtInfo] = useState<boolean>(true)
  const [displayTerminatedAtInfo, setDisplayTerminatedAtInfo] = useState<boolean>(false)

  const { authUser, browseQuestionsPageState } = useAppContext()

  const { tabKey } = browseQuestionsPageState

  const { item, onItemClick } = props
  const isTerminated = Boolean(authUser && item.terminatedAt)

  useLayoutEffect(() => {
    if (!props.isFetching) {
      setDisplayCreatedAtInfo(!item.requestorAnsweredAt && tabKey !== Filter.Terminated)
      setDisplayTerminatedAtInfo(
        item.terminatedAt && [Filter.Created, Filter.Terminated].includes(tabKey)
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.isFetching])

  return (
    <div className={styles.container} onClick={onItemClick}>
      <div>
        <div>
          <div>
            <AppHeader data-testid="title" text={item.text} lineThrough={isTerminated} />
          </div>
          <div>
            <UserAvatar userId={item.creatorId.toString()} size={Size.S} />
          </div>
        </div>
        <div>
          {item.submittedTimes ? (
            <p className={globalStyles.grayText}>
              {t('question.info.submittedTimes', {
                count: item.submittedTimes,
              })}
            </p>
          ) : null}
          {displayCreatedAtInfo && (
            <p className={globalStyles.grayText}>
              {t('question.info.creationTimePassed', {
                timePassed: humanizeFromToNow(item.createdAt, i18n.language),
              })}
            </p>
          )}
          {item.requestorAnsweredAt ? (
            <p className={globalStyles.grayText}>
              {t('question.info.submissionTimePassed', {
                timePassed: humanizeFromToNow(item.requestorAnsweredAt, i18n.language),
              })}
            </p>
          ) : null}
          {displayTerminatedAtInfo ? (
            <p className={globalStyles.grayText}>
              {t('question.info.terminationTimePassed', {
                timePassed: humanizeFromToNow(item.terminatedAt, i18n.language),
              })}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export default QuestionListItem
