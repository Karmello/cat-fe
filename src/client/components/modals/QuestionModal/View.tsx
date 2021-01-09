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
          dispatch={props.dispatch}
          remoteData={props.remoteData}
          currentPageKey={props.currentPageKey}
          currentQuestionId={props.currentQuestionId}
          browseQuestionsForm={props.browseQuestionsForm}
          inputData={props.inputData}
          no={props.no}
          setRefreshListAfterClose={props.setRefreshListAfterClose}
          onNavPrevClick={onNavPrevClick}
          onNavNextClick={onNavNextClick}
          closeAppModal={props.closeAppModal}
        />
      </Modal.Header>
      <Modal.Content scrolling>
        <QuestionContent
          dispatch={props.dispatch}
          remoteData={props.remoteData}
          currentPageKey={props.currentPageKey}
          browseQuestionsForm={props.browseQuestionsForm}
          inputData={props.inputData}
          setRefreshListAfterClose={props.setRefreshListAfterClose}
        >
          {resetForm => (_resetForm = resetForm)}
        </QuestionContent>
      </Modal.Content>
    </Modal>
  )
}

export default View
