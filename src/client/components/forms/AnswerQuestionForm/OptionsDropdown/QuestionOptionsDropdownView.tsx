import React from 'react'
import { Dropdown, Icon } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS } from 'utils/index'
import dict from 'dictionary/index'

type TProps = {
  makingRequest?: boolean
  deletable: boolean
  watchable: boolean
  reportable: boolean
  inputData: IQuestion
  onDropdownShareClick: (id: string) => void
  onDropdownDeleteClick: () => void
  onDropdownReportClick: () => void
  onDropdownWatchClick: () => void
  closeModal?: () => void
}

const QuestionOptionsDropdownView = (props: TProps) => {
  //
  const { deletable, watchable, reportable, inputData, closeModal } = props

  return (
    <div style={{ height: '38px' }}>
      <Dropdown
        button
        icon="dropdown"
        text={dict.modals.question.header.dropdown.label}
        pointing="top right"
        loading={props.makingRequest}
        disabled={props.makingRequest}
        style={{ width: '114px' }}
      >
        <Dropdown.Menu>
          <Dropdown.Item onClick={() => props.onDropdownShareClick(props.inputData._id)}>
            <Icon {...APP_ICONS.share} />
            <b style={{ position: 'relative', left: '-5px' }}>
              {dict.modals.question.header.dropdown.items.share}
            </b>
          </Dropdown.Item>
          {watchable && (
            <Dropdown.Item onClick={props.onDropdownWatchClick}>
              <Icon {...APP_ICONS.watched} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {inputData.watched
                  ? dict.modals.question.header.dropdown.items.unwatch
                  : dict.modals.question.header.dropdown.items.watch}
              </b>
            </Dropdown.Item>
          )}
          {reportable && (
            <Dropdown.Item onClick={props.onDropdownReportClick}>
              <Icon {...APP_ICONS.ban} />
              <b style={{ position: 'relative', left: '-5px' }}>
                {dict.modals.question.header.dropdown.items.report}
              </b>
            </Dropdown.Item>
          )}
          {deletable && (
            <Dropdown.Item onClick={props.onDropdownDeleteClick}>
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
  )
}

export default QuestionOptionsDropdownView
