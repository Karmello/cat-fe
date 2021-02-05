import React from 'react'
import { Dispatch } from 'redux'
import { Modal } from 'semantic-ui-react'

import {
  PageKey,
  Direction,
  ModalName,
  TRemoteData,
  TModal,
  TBrowseQuestionsFormValues,
} from 'utils/index'

import { IQuestion } from 'shared/utils/index'
import { QuestionHeader, QuestionContent } from 'client/components/index'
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
}

const View = (props: TProps) => {
  //
  const _didVote = didVote(props.inputData)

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

  return (
    <Modal
      open={props.modal[ModalName.QuestionModal].open}
      size={_didVote ? 'large' : undefined}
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
      <Modal.Content scrolling>
        <QuestionContent {...props}>{resetForm => (_resetForm = resetForm)}</QuestionContent>
      </Modal.Content>
    </Modal>
  )
}

export default View
