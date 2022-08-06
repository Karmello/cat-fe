import { useTranslation } from 'react-i18next'

import { PageKey, APP_ICONS } from 'client/utils'
import { CurrentQuestionContext } from 'client/hooks'

const getMenuItems = (currentQuestionContext: CurrentQuestionContext) => {
  const { t } = useTranslation()

  const {
    currenPageKey,
    currentQuestion,
    isInReanswerMode,
    isDeletable,
    isFollowable,
    isReportable,
    isReanswerable,
    onRefreshClick,
    onShareClick,
    onDeleteClick,
    onReportClick,
    onFollowClick,
    onReanswerClick,
    onModalClose,
  } = currentQuestionContext

  const menuItems = [
    {
      label: t('items.refresh'),
      icon: APP_ICONS.refresh,
      onClick: onRefreshClick,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('items.reanswer'),
      icon: APP_ICONS.reanswer,
      onClick: onReanswerClick,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('items.share'),
      icon: APP_ICONS.share,
      onClick: () => onShareClick(currentQuestion?._id.toString()),
    },
    {
      label: currentQuestion?.isFollowedByRequestor
        ? t('items.unfollow')
        : t('items.follow'),
      icon: currentQuestion?.isFollowedByRequestor
        ? APP_ICONS.unfollow
        : APP_ICONS.followed,
      onClick: onFollowClick,
      hide: !isFollowable,
    },
    {
      label: t('items.report'),
      icon: APP_ICONS.ban,
      onClick: onReportClick,
      hide: !isReportable,
    },
    {
      label: t('items.delete'),
      icon: APP_ICONS.delete,
      onClick: onDeleteClick,
      hide: !isDeletable,
    },
  ]

  if (currenPageKey !== PageKey.QuestionPage) {
    menuItems.push({
      label: t('items.close'),
      icon: APP_ICONS.close,
      onClick: onModalClose,
    })
  }

  return menuItems
}

export default getMenuItems
