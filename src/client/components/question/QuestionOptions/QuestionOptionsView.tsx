import React from 'react'
import { Dropdown, Icon, Button } from 'semantic-ui-react'
import get from 'lodash/get'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import { wasQuestionAnsweredByAuthUser } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  makingRequest: boolean
  showColumnChart: boolean
  deletable: boolean
  followable: boolean
  reportable: boolean
  inputData: IQuestion
  onDropdownShareClick: (id: string) => void
  onDropdownDeleteClick: () => void
  onDropdownReportClick: () => void
  onDropdownFollowClick: () => void
  onToggleStatsClick: () => void
}

const QuestionOptionsView = ({
  makingRequest,
  showColumnChart,
  deletable,
  followable,
  reportable,
  inputData,
  onDropdownShareClick,
  onDropdownDeleteClick,
  onDropdownReportClick,
  onDropdownFollowClick,
  onToggleStatsClick,
}: TProps) => (
  <div style={{ display: 'flex', height: '38px' }}>
    <div>
      <Dropdown
        button
        icon="dropdown"
        text={dict.modals.question.header.dropdown.label}
        pointing="top right"
        loading={makingRequest}
        disabled={makingRequest}
        style={{ width: '114px' }}
      >
        <Dropdown.Menu>
          <Dropdown.Item onClick={() => onDropdownShareClick(inputData._id)}>
            <Icon {...APP_ICONS.share} />
            <b style={{ position: 'relative', left: '-5px' }}>
              {dict.modals.question.header.dropdown.items.share}
            </b>
          </Dropdown.Item>
          {followable && (
            <Dropdown.Item onClick={onDropdownFollowClick}>
              <Icon {...APP_ICONS.followed} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {get(inputData, 'meta.isFollowedByAuthUser', false)
                  ? dict.modals.question.header.dropdown.items.unfollow
                  : dict.modals.question.header.dropdown.items.follow}
              </b>
            </Dropdown.Item>
          )}
          {reportable && (
            <Dropdown.Item onClick={onDropdownReportClick}>
              <Icon {...APP_ICONS.ban} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {dict.modals.question.header.dropdown.items.report}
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
        </Dropdown.Menu>
      </Dropdown>
    </div>
    {wasQuestionAnsweredByAuthUser(inputData) && (
      <div style={{ paddingLeft: '2px' }}>
        <Button icon onClick={onToggleStatsClick}>
          {showColumnChart ? <Icon name="unordered list" /> : <Icon name="chart bar" />}
        </Button>
      </div>
    )}
  </div>
)

export default QuestionOptionsView
