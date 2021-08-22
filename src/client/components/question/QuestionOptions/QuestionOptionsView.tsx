import React from 'react'
import { Dropdown, Icon, Button } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  makingRequest: boolean
  showColumnChart: boolean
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
  showColumnChart,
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
      <Dropdown
        button
        icon="dropdown"
        text={dict.modals.question.header.dropdown.label}
        pointing="top right"
        loading={makingRequest}
        disabled={makingRequest}
      >
        <Dropdown.Menu>
          {reanswerable && !reanswerMode && (
            <Dropdown.Item onClick={onDropdownReanswerClick}>
              <Icon {...APP_ICONS.reanswer} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {dict.modals.question.header.dropdown.items.reanswer}
              </b>
            </Dropdown.Item>
          )}
          {followable && (
            <Dropdown.Item onClick={onDropdownFollowClick}>
              <Icon {...APP_ICONS.followed} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {inputData.isFollowedByRequestor
                  ? dict.modals.question.header.dropdown.items.unfollow
                  : dict.modals.question.header.dropdown.items.follow}
              </b>
            </Dropdown.Item>
          )}
          {deletable && (
            <Dropdown.Item onClick={onDropdownDeleteClick}>
              <Icon {...APP_ICONS.delete} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {dict.modals.question.header.dropdown.items.delete}
              </b>
            </Dropdown.Item>
          )}
          <Dropdown.Item onClick={() => onDropdownShareClick(inputData._id)}>
            <Icon {...APP_ICONS.share} />
            <b style={{ position: 'relative', left: '-5px' }}>
              {dict.modals.question.header.dropdown.items.share}
            </b>
          </Dropdown.Item>
          {reportable && (
            <Dropdown.Item onClick={onDropdownReportClick}>
              <Icon {...APP_ICONS.ban} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {dict.modals.question.header.dropdown.items.report}
              </b>
            </Dropdown.Item>
          )}
          <Dropdown.Item onClick={onDropdownCloseClick}>
            <Icon {...APP_ICONS.close} />
            <b style={{ position: 'relative', left: '-5px' }}>
              {dict.modals.question.header.dropdown.items.close}
            </b>
          </Dropdown.Item>
        </Dropdown.Menu>
      </Dropdown>
    </div>
  </div>
)

export default QuestionOptionsView
