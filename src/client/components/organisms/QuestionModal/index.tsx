import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { Dialog, DialogContent, Grow } from '@material-ui/core'
import { TransitionProps } from '@material-ui/core/transitions'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { Question } from 'client/components'
import { setAppModalQuestionId } from 'client/store/actions'
import { TStore, MODAL_TRANSITION_DURATION, WHITE } from 'utils/index'
import { IQuestion } from 'shared/utils/index'

const Transition = React.forwardRef(
  (props: TransitionProps & { children?: React.ReactElement }, ref: React.Ref<unknown>) => {
    return <Grow ref={ref} {...props} />
  }
)

type TProps = {
  isLoading: boolean
  appModalQuestionId: string
  questions: { data: IQuestion[] }
  freshQuestion: IQuestion
}

let ref

const QuestionModal = ({ isLoading, appModalQuestionId, questions, freshQuestion }: TProps) => {
  //
  const dispatch = useDispatch()

  const onClose = () => dispatch(setAppModalQuestionId(null))

  let inputData: IQuestion

  if (freshQuestion && freshQuestion._id === appModalQuestionId) {
    inputData = freshQuestion
  } else if (questions?.data?.length > 0) {
    inputData = questions.data.find(item => item._id === appModalQuestionId)
  }

  if (!inputData) return null
  if (ref && isLoading) ref.scrollTo(0, 0)

  return (
    <Dialog
      open={Boolean(appModalQuestionId)}
      onClose={onClose}
      TransitionComponent={Transition}
      transitionDuration={MODAL_TRANSITION_DURATION}
      maxWidth="md"
      fullWidth
      disableScrollLock
      PaperProps={{
        style: {
          backgroundColor: fade(WHITE, 0.9),
        },
      }}
    >
      <DialogContent
        ref={(_ref: HTMLElement) => {
          ref = _ref
          if (ref) ref.scrollTo(0, 0)
        }}
        style={{ overflowY: 'scroll' }}
      >
        <div>
          <Question inputData={inputData} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default connect((store: TStore) => ({
  isLoading: store.app.isLoading,
  appModalQuestionId: store.app.appModalQuestionId,
  questions: store.remoteData.questions,
  freshQuestion: store.remoteData.freshQuestion,
}))(QuestionModal)
