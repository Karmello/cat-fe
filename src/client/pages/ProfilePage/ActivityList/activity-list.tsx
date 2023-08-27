import { useTranslation } from 'react-i18next'
import { Header, Icon } from 'semantic-ui-react'

import { ACTIVITY_LIST_MAX_ITEMS, IActivity } from 'atw-shared/utils'
import { useGetUserActivity } from 'client/api'
import { List } from 'client/ui-building-blocks'
import { passedSince, getQuestionUrl } from 'client/services'

import globalStyles from 'src/client/styles/globals.module.scss'
import styles from './activity-list.module.scss'

const ActivityList = () => {
  const { t, i18n } = useTranslation()

  const { data: activityData, isLoading, isFetching } = useGetUserActivity()

  const renderActivityItem = (item: IActivity) => {
    const onQuestionLinkClick = () => {
      window.open(getQuestionUrl(item._id.toString()), '_blank')
    }

    return (
      <div className={styles.activityItem}>
        <div>
          {item.createdAt && <Icon name="write" className={globalStyles.icon} />}
          {item.answeredAt && <Icon name="check" className={globalStyles.icon} />}
          {item.terminatedAt && (
            <Icon name="stop circle outline" className={globalStyles.icon} />
          )}
          {item.reportedAt && <Icon name="bug" className={globalStyles.icon} />}
        </div>
        <div className={styles.textContent}>
          <div className={styles.actionColumn}>
            <div>
              {item.createdAt && <span>{t('profilePage.activity.created')}</span>}
              {item.answeredAt && <span>{t('profilePage.activity.answered')}</span>}
              {item.terminatedAt && <span>{t('profilePage.activity.terminated')}</span>}
              {item.reportedAt && <span>{t('profilePage.activity.reported')}</span>}
              &nbsp;
              <span>
                {passedSince(
                  item.createdAt ||
                    item.answeredAt ||
                    item.terminatedAt ||
                    item.reportedAt,
                  i18n.language
                )}
              </span>
            </div>
          </div>
          <div className={styles.linkColumn}>
            <Header as="h4" content={item.text} onClick={onQuestionLinkClick} />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.activityList}>
      <List
        title={t('profilePage.activity.title')}
        data={{ count: activityData?.data.length, data: activityData?.data }}
        isLoading={isLoading}
        isFetching={isFetching}
        renderItem={renderActivityItem}
        displayScrollTopBtn={activityData?.data.length >= ACTIVITY_LIST_MAX_ITEMS / 2}
        readItemsMaxCount={ACTIVITY_LIST_MAX_ITEMS}
      />
    </div>
  )
}

export default ActivityList
