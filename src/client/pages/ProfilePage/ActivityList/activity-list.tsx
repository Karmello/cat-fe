import { useTranslation } from 'react-i18next'

import { ACTIVITY_LIST_MAX_ITEMS, IActivity } from 'atw-shared/utils'
import { AppIcon, AppList, AppParagraph } from 'client/ui-building-blocks'
import { useGetUserActivity } from 'client/api'
import { humanizeFromToNow, getQuestionUrl } from 'client/services'

import styles from './activity-list.module.scss'

const ActivityList = () => {
  const { t, i18n } = useTranslation()

  const { data: activityData, isLoading, isFetching } = useGetUserActivity()

  const renderActivityItem = (item: IActivity, i: number) => {
    const onQuestionLinkClick = () => {
      window.open(getQuestionUrl(item._id.toString()), '_blank')
    }

    let fieldName

    if (item.createdAt) fieldName = 'createdAt'
    else if (item.answeredAt) fieldName = 'answeredAt'
    else if (item.terminatedAt) fieldName = 'terminatedAt'
    else if (item.reportedAt) fieldName = 'reportedAt'

    const actionText =
      t('profilePage.activity', { returnObjects: true })[fieldName] +
      ' ' +
      humanizeFromToNow(
        item.createdAt || item.answeredAt || item.terminatedAt || item.reportedAt,
        i18n.language
      )

    return (
      <div key={i} className={styles.activityItem} onClick={onQuestionLinkClick}>
        <div>
          {item.createdAt && <AppIcon name="write" />}
          {item.answeredAt && <AppIcon name="checked" />}
          {item.terminatedAt && <AppIcon name="terminated" />}
          {item.reportedAt && <AppIcon name="bug" />}
        </div>
        <div className={styles.textContent}>
          <div className={styles.linkColumn}>
            <AppParagraph text={item.text} />
          </div>
          <div className={styles.actionColumn}>
            <AppParagraph text={actionText} color="secondary" size="small" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <AppList
      data={{ count: activityData?.data.length, data: activityData?.data }}
      renderItem={renderActivityItem}
      title={t('profilePage.activity.title')}
      isLoading={isLoading}
      isFetching={isFetching}
      pageSize={ACTIVITY_LIST_MAX_ITEMS}
      gridLayoutVariant="list"
    />
  )
}

export default ActivityList
