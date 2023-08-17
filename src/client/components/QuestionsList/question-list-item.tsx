import { useEffect, useState } from 'react'
import { useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { Header } from 'semantic-ui-react'

import { Filter, IQuestion } from 'atw-shared/utils'
import { State } from 'client/utils'
import { UserAvatar } from 'client/components'
import { isLoggedIn, passedSince } from 'client/services'
import { useAppContext } from 'client/hooks'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './question-list-item.module.scss'

type Props = {
  activePage: number
  item: IQuestion
  isLoading: boolean
  onItemClick: () => void
}

const QuestionListItem = (props: Props) => {
  const { t, i18n } = useTranslation()

  const [displayCreatedAtInfo, setDisplayCreatedAtInfo] = useState<boolean>(true)
  const [displayTerminatedAtInfo, setDisplayTerminatedAtInfo] = useState<boolean>(false)

  const { browseQuestionsPageState } = useAppContext()

  const { tabKey } = browseQuestionsPageState

  const { user } = useSelector((state: State) => state.api)

  const { item, onItemClick } = props
  const isTerminated = isLoggedIn(user) && item.terminatedAt

  useEffect(() => {
    if (!props.isLoading) {
      setDisplayCreatedAtInfo(!item.requestorAnsweredAt && tabKey !== Filter.Terminated)
      setDisplayTerminatedAtInfo(
        item.terminatedAt && [Filter.Created, Filter.Terminated].includes(tabKey)
      )
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.isLoading])

  return (
    <div className={styles.container} onClick={onItemClick}>
      <div>
        <div>
          <div>
            <Header
              className={globalStyles.text}
              style={{
                textDecoration: isTerminated ? 'line-through' : 'initial',
                margin: 0,
              }}
              as="h4"
              content={item.text}
            />
          </div>
          <div>
            <UserAvatar userId={item.creatorId.toString()} size="S" />
          </div>
        </div>
        {user ? (
          <div>
            {item.submittedTimes ? (
              <div className={globalStyles.grayText}>
                {t('question.content.submittedTimes', {
                  count: item.submittedTimes,
                })}
              </div>
            ) : null}
            {displayCreatedAtInfo && (
              <div className={globalStyles.grayText}>
                {t('question.content.creationTimePassed', {
                  timePassed: passedSince(item.createdAt, i18n.language),
                })}
              </div>
            )}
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
        ) : null}
      </div>
    </div>
  )
}

export default QuestionListItem
