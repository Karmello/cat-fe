import React, { useState } from 'react'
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
import { QuestionHeader, QuestionContent, QuestionOptionsDropdown } from 'client/components/index'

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
  const [makingRequest, setMakingRequest] = useState<boolean>(false)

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
      size="tiny"
      centered={false}
      onClose={props.closeModal}
    >
      <Modal.Header>
        <QuestionHeader
          onNavPrevClick={onNavPrevClick}
          onNavNextClick={onNavNextClick}
          makingRequest={makingRequest}
          setMakingRequest={setMakingRequest}
          {...props}
        />
      </Modal.Header>
      <Modal.Content scrolling>
        <QuestionContent {...props}>{resetForm => (_resetForm = resetForm)}</QuestionContent>
      </Modal.Content>
      <Modal.Actions>
        <QuestionOptionsDropdown
          makingRequest={makingRequest}
          setMakingRequest={setMakingRequest}
          {...props}
        />
      </Modal.Actions>
    </Modal>
  )
}

export default View
