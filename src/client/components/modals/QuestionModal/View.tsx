import React from 'react'
import { Dispatch } from 'redux'
import { Modal, Button, Icon } from 'semantic-ui-react'

import {
  PageKey,
  Direction,
  ModalName,
  TRemoteData,
  TModal,
  TBrowseQuestionsFormValues,
} from 'utils/index'

import { IQuestion } from 'shared/utils/index'
import { QuestionHeader, QuestionContent, QuestionOptionsDropdown } from 'client/components/index'
import { didVote } from 'client/helpers/index'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  modal: TModal
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
  inputData: IQuestion
  no: number
  onNavigate: (direction: Direction) => void
  closeModal: () => void
  makingRequest: boolean
  setMakingRequest: (makingRequest: boolean) => void
  showStats: boolean
  setShowStats: (showStats: boolean) => void
}

const View = (props: TProps) => {
  //
  let _resetForm

  /* istanbul ignore next */
  const onNavPrevClick = () => {
    if (_resetForm) _resetForm()
    props.onNavigate(Direction.Prev)
  }

  /* istanbul ignore next */
  const onNavNextClick = () => {
    if (_resetForm) _resetForm()
    props.onNavigate(Direction.Next)
  }

  /* istanbul ignore next */
  const onToggleStatsClick = () => {
    props.setShowStats(!props.showStats)
  }

  const _didVote = didVote(props.inputData)

  return (
    <Modal
      open={props.modal[ModalName.QuestionModal].open}
      size="tiny"
      centered={false}
      onClose={props.closeModal}
    >
      <Modal.Header>
        <QuestionHeader
          onNavPrevClick={onNavPrevClick}
          onNavNextClick={onNavNextClick}
          {...props}
        />
      </Modal.Header>
      <Modal.Content>
        <QuestionContent {...props}>{resetForm => (_resetForm = resetForm)}</QuestionContent>
      </Modal.Content>
      <Modal.Actions>
        <div style={{ display: 'flex' }}>
          {_didVote && (
            <div>
              <Button icon onClick={onToggleStatsClick}>
                {props.showStats ? <Icon name="unordered list" /> : <Icon name="chart bar" />}
              </Button>
            </div>
          )}
          <div style={{ flex: 1 }}>
            <QuestionOptionsDropdown {...props} />
          </div>
        </div>
      </Modal.Actions>
    </Modal>
  )
}

export default View
