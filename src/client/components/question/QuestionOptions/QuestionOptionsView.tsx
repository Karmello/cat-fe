import React from 'react'
import { Dropdown, Icon, Button } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import { isQuestionAnswered } from 'client/helpers/index'
import dict from 'dictionary/index'

type TProps = {
  makingRequest?: boolean
  showColumnChart: boolean
  deletable: boolean
  watchable: boolean
  reportable: boolean
  inputData: IQuestion
  onDropdownShareClick: (id: string) => void
  onDropdownDeleteClick: () => void
  onDropdownReportClick: () => void
  onDropdownWatchClick: () => void
  onToggleStatsClick: () => void
  closeModal?: () => void
}

const QuestionOptionsView = ({
  makingRequest,
  showColumnChart,
  deletable,
  watchable,
  reportable,
  inputData,
  onDropdownShareClick,
  onDropdownDeleteClick,
  onDropdownReportClick,
  onDropdownWatchClick,
  onToggleStatsClick,
  closeModal,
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
          {watchable && (
            <Dropdown.Item onClick={onDropdownWatchClick}>
              <Icon {...APP_ICONS.watched} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {inputData.watched
                  ? dict.modals.question.header.dropdown.items.unwatch
                  : dict.modals.question.header.dropdown.items.watch}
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
          {closeModal && (
            <Dropdown.Item onClick={closeModal}>
              <Icon {...APP_ICONS.back} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {dict.modals.question.header.dropdown.items.back}
              </b>
            </Dropdown.Item>
          )}
        </Dropdown.Menu>
      </Dropdown>
    </div>
    {isQuestionAnswered(inputData) && (
      <div style={{ paddingLeft: '2px' }}>
        <Button icon onClick={onToggleStatsClick}>
          {showColumnChart ? <Icon name="unordered list" /> : <Icon name="chart bar" />}
        </Button>
      </div>
    )}
  </div>
)

export default QuestionOptionsView
