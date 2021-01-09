import React from 'react'
import { Dispatch } from 'redux'
import { Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { PageKey, Direction, TRemoteData, TBrowseQuestionsFormValues } from 'utils/index'
import { QuestionHeader, QuestionContent } from 'client/components/index'
import { didVote } from 'client/helpers/index'

type TProps = {
  dispatch: Dispatch
  remoteData: TRemoteData
  currentPageKey: PageKey
  browseQuestionsForm: TBrowseQuestionsFormValues
  currentQuestionId: string
  inputData: IQuestion
  no: number
  setRefreshListAfterClose: (refresh: boolean) => void
  onNavigate: (direction: Direction) => void
  closeAppModal: () => void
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
      open={Boolean(props.currentQuestionId)}
      onClose={props.closeAppModal}
      size={_didVote ? 'large' : undefined}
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
