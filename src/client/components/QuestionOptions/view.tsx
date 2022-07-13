import React from 'react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS, PageKey } from 'utils/index'
import { ContextMenu } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  makingRequest: boolean
  deletable: boolean
  followable: boolean
  reportable: boolean
  reanswerable: boolean
  reanswerMode: boolean
  inputData: IQuestion
  currentPageKey: PageKey
  onDropdownShareClick: (id: string) => void
  onDropdownDeleteClick: () => void
  onDropdownReportClick: () => void
  onDropdownFollowClick: () => void
  onDropdownReanswerClick: () => void
  onDropdownCloseClick: () => void
  onDropdownRefreshClick: () => void
}

const QuestionOptionsView = ({
  makingRequest,
  deletable,
  followable,
  reportable,
  reanswerable,
  reanswerMode,
  inputData,
  currentPageKey,
  onDropdownShareClick,
  onDropdownDeleteClick,
  onDropdownReportClick,
  onDropdownFollowClick,
  onDropdownReanswerClick,
  onDropdownCloseClick,
  onDropdownRefreshClick,
}: TProps) => {
  //
  const menuItems = [
    {
      label: dict.modals.question.header.dropdown.items.refresh,
      icon: APP_ICONS.refresh,
      onClick: onDropdownRefreshClick,
      hide: !reanswerable || reanswerMode,
    },
    {
      label: dict.modals.question.header.dropdown.items.reanswer,
      icon: APP_ICONS.reanswer,
      onClick: onDropdownReanswerClick,
      hide: !reanswerable || reanswerMode,
    },
    {
      label: inputData.isFollowedByRequestor
        ? dict.modals.question.header.dropdown.items.unfollow
        : dict.modals.question.header.dropdown.items.follow,
      icon: inputData.isFollowedByRequestor ? APP_ICONS.unfollow : APP_ICONS.followed,
      onClick: onDropdownFollowClick,
      hide: !followable,
    },
    {
      label: dict.modals.question.header.dropdown.items.delete,
      icon: APP_ICONS.delete,
      onClick: onDropdownDeleteClick,
      hide: !deletable,
    },
    {
      label: dict.modals.question.header.dropdown.items.share,
      icon: APP_ICONS.share,
      onClick: () => onDropdownShareClick(inputData._id.toString()),
    },
    {
      label: dict.modals.question.header.dropdown.items.report,
      icon: APP_ICONS.ban,
      onClick: onDropdownReportClick,
      hide: !reportable,
    },
  ]

  if (currentPageKey !== PageKey.QuestionPage) {
    menuItems.push({
      label: dict.modals.question.header.dropdown.items.close,
      icon: APP_ICONS.close,
      onClick: onDropdownCloseClick,
    })
  }

  return (
    <div style={{ display: 'flex', height: '38px' }}>
      <ContextMenu
        label={dict.modals.question.header.dropdown.label}
        isLoading={makingRequest}
        isDisabled={makingRequest}
        items={menuItems}
      />
    </div>
  )
}

export default QuestionOptionsView
