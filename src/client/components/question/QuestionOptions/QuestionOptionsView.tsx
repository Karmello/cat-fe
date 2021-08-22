import React from 'react'
import { Icon, Button } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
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
  onDropdownShareClick: (id: string) => void
  onDropdownDeleteClick: () => void
  onDropdownReportClick: () => void
  onDropdownFollowClick: () => void
  onDropdownReanswerClick: () => void
  onDropdownCloseClick: () => void
  onToggleStatsClick: () => void
}

const QuestionOptionsView = ({
  makingRequest,
  deletable,
  followable,
  reportable,
  reanswerable,
  reanswerMode,
  inputData,
  onDropdownShareClick,
  onDropdownDeleteClick,
  onDropdownReportClick,
  onDropdownFollowClick,
  onDropdownReanswerClick,
  onDropdownCloseClick,
  onToggleStatsClick,
}: TProps) => (
  <div style={{ display: 'flex', height: '38px' }}>
    {reanswerable && !reanswerMode && (
      <div style={{ paddingRight: '2px' }}>
        <Button icon onClick={onToggleStatsClick}>
          <Icon name="chart bar" />
        </Button>
      </div>
    )}
    <div>
      <ContextMenu
        label={dict.modals.question.header.dropdown.label}
        isLoading={makingRequest}
        isDisabled={makingRequest}
        items={[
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
            icon: APP_ICONS.followed,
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
            onClick: () => onDropdownShareClick(inputData._id),
          },
          {
            label: dict.modals.question.header.dropdown.items.report,
            icon: APP_ICONS.ban,
            onClick: onDropdownReportClick,
            hide: !reportable,
          },
          {
            label: dict.modals.question.header.dropdown.items.close,
            icon: APP_ICONS.close,
            onClick: onDropdownCloseClick,
          },
        ]}
      />
    </div>
  </div>
)

export default QuestionOptionsView
