import { useTranslation } from 'react-i18next'

import { ACTIVITY_LIST_MAX_ITEMS, IActivity } from 'atw-shared/utils'
import { useGetUserActivity } from 'client/api'
import { List } from 'client/components'
import { passedSince, getQuestionUrl } from 'client/services'

import styles from './activity-list.module.scss'

const ActivityList = () => {
  const { t, i18n } = useTranslation()

  const { data: activityData, isFetching: isFetchingActivities } = useGetUserActivity()

  const renderActivityItem = (item: IActivity) => {
    return (
      <div className={styles.activityItem}>
        <div className={styles.actionColumn}>
          {item.createdAt && <span>{t('profilePage.activity.created')}</span>}
          {item.answeredAt && <span>{t('profilePage.activity.answered')}</span>}
          {item.terminatedAt && <span>{t('profilePage.activity.terminated')}</span>}
          {item.reportedAt && <span>{t('profilePage.activity.reported')}</span>}
          &nbsp;
          <span>
            {passedSince(
              item.createdAt || item.answeredAt || item.terminatedAt || item.reportedAt,
              i18n.language
            )}
          </span>
        </div>
        <div className={styles.linkColumn}>
          <a href={getQuestionUrl(item._id.toString())} target="_blank" rel="noreferrer">
            {item.text}
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className={styles.activityList}>
      <List
        title={t('profilePage.activity.title')}
        data={activityData?.data}
        isLoading={isFetchingActivities}
        renderItem={renderActivityItem}
        displayScrollTopBtn={activityData?.data.length >= ACTIVITY_LIST_MAX_ITEMS / 2}
      />
    </div>
  )
}

export default ActivityList
