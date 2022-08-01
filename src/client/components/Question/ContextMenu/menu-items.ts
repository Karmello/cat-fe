import { PageKey, APP_ICONS } from 'client/utils'
import { CurrentQuestionContext } from 'client/hooks'
import dict from 'client/dictionary'

const getMenuItems = (currentQuestionContext: CurrentQuestionContext) => {
  //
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
      label: dict.modals.question.header.dropdown.items.refresh,
      icon: APP_ICONS.refresh,
      onClick: onRefreshClick,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: dict.modals.question.header.dropdown.items.reanswer,
      icon: APP_ICONS.reanswer,
      onClick: onReanswerClick,
      hide: !isReanswerable || isInReanswerMode,
    },
    {
      label: dict.modals.question.header.dropdown.items.share,
      icon: APP_ICONS.share,
      onClick: () => onShareClick(currentQuestion?._id.toString()),
    },
    {
      label: currentQuestion?.isFollowedByRequestor
        ? dict.modals.question.header.dropdown.items.unfollow
        : dict.modals.question.header.dropdown.items.follow,
      icon: currentQuestion?.isFollowedByRequestor
        ? APP_ICONS.unfollow
        : APP_ICONS.followed,
      onClick: onFollowClick,
      hide: !isFollowable,
    },
    {
      label: dict.modals.question.header.dropdown.items.report,
      icon: APP_ICONS.ban,
      onClick: onReportClick,
      hide: !isReportable,
    },
    {
      label: dict.modals.question.header.dropdown.items.delete,
      icon: APP_ICONS.delete,
      onClick: onDeleteClick,
      hide: !isDeletable,
    },
  ]

  if (currenPageKey !== PageKey.QuestionPage) {
    menuItems.push({
      label: dict.modals.question.header.dropdown.items.close,
      icon: APP_ICONS.close,
      onClick: onModalClose,
    })
  }

  return menuItems
}

export default getMenuItems
