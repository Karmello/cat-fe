import { PageKey, APP_ICONS } from 'client/utils'
import { CurrentQuestionContext } from 'client/hooks'
import i18n from 'client/dictionary/i18n'

const getMenuItems = (currentQuestionContext: CurrentQuestionContext) => {
  const { t } = i18n

  const {
    currentPageKey,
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
      label: t('question.contextMenu.items.refresh'),
      icon: APP_ICONS.refresh,
      onClick: onRefreshClick,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.reanswer'),
      icon: APP_ICONS.reanswer,
      onClick: onReanswerClick,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: t('question.contextMenu.items.share'),
      icon: APP_ICONS.share,
      onClick: () => onShareClick(currentQuestion?._id.toString()),
    },
    {
      label: currentQuestion?.isFollowedByRequestor
        ? t('question.contextMenu.items.unfollow')
        : t('question.contextMenu.items.follow'),
      icon: currentQuestion?.isFollowedByRequestor
        ? APP_ICONS.unfollow
        : APP_ICONS.followed,
      onClick: onFollowClick,
      hide: !isFollowable,
    },
    {
      label: t('question.contextMenu.items.report'),
      icon: APP_ICONS.ban,
      onClick: onReportClick,
      hide: !isReportable,
    },
    {
      label: t('question.contextMenu.items.delete'),
      icon: APP_ICONS.delete,
      onClick: onDeleteClick,
      hide: !isDeletable,
    },
  ]

  if (currentPageKey !== PageKey.QuestionPage) {
    menuItems.push({
      label: t('question.contextMenu.items.close'),
      icon: APP_ICONS.close,
      onClick: onModalClose,
    })
  }

  return menuItems
}

export default getMenuItems
