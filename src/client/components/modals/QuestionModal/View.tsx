import React from 'react'
import { connect } from 'react-redux'
import { Modal } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { Direction, TStore } from 'utils/index'
import { QuestionHeader, QuestionForm, QuestionStats } from 'client/components/index'

type TProps = {
  currentQuestionId: string
  inputData: IQuestion
  no: number
  setRefreshListAfterClose: (refresh: boolean) => void
  onNavigate: (direction: Direction) => void
  closeAppModal: () => void
}

const View = (props: TProps) => {
  //
  const didVote = props.inputData.answers.some(answer => answer.votesInfo.didVote)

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
      size={didVote ? 'large' : undefined}
    >
      <Modal.Header>
        <QuestionHeader
          inputData={props.inputData}
          no={props.no}
          setRefreshListAfterClose={props.setRefreshListAfterClose}
          onNavPrevClick={onNavPrevClick}
          onNavNextClick={onNavNextClick}
          closeAppModal={props.closeAppModal}
        />
      </Modal.Header>
      <Modal.Content scrolling>
        {!didVote ? (
          <QuestionForm
            inputData={props.inputData}
            setRefreshListAfterClose={props.setRefreshListAfterClose}
          >
            {resetForm => (_resetForm = resetForm)}
          </QuestionForm>
        ) : (
          <QuestionStats inputData={props.inputData} />
        )}
      </Modal.Content>
    </Modal>
  )
}

export default connect((store: TStore) => ({
  currentQuestionId: store.app.currentQuestionId,
}))(View)
