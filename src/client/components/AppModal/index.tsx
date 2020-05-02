import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { Dialog, DialogContent, Slide } from '@material-ui/core'
import { TransitionProps } from '@material-ui/core/transitions'

import { Question } from 'client/components'
import { setAppModalQuestionId } from 'client/store/actions'
import { TStore } from 'utils/index'
import { IQuestion } from 'shared/utils/index'

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children?: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="left" style={{ position: 'fixed', right: 0 }} ref={ref} {...props} />
})

type TProps = {
  appModalQuestionId: string
  questions: { data: Array<IQuestion> }
  freshQuestion: IQuestion
}

const AppModal = ({ appModalQuestionId, questions, freshQuestion }: TProps) => {
  //
  const dispatch = useDispatch()

  const onClose = () => dispatch(setAppModalQuestionId(null))

  let inputData

  if (freshQuestion && freshQuestion._id === appModalQuestionId) {
    inputData = freshQuestion
  } else if (questions?.data?.length > 0) {
    inputData = questions.data.find(item => item._id === appModalQuestionId)
  }

  if (!inputData) return null

  return (
    <Dialog
      open={Boolean(appModalQuestionId)}
      onClose={onClose}
      TransitionComponent={Transition}
      fullScreen
    >
      <DialogContent
        ref={(ref: HTMLElement) => ref && ref.scrollTo(0, 0)}
        style={{ overflowY: 'scroll' }}
      >
        <div style={{ width: '500px', maxWidth: '100%' }}>
          <Question inputData={inputData} />
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default connect((store: TStore) => ({
  appModalQuestionId: store.app.appModalQuestionId,
  questions: store.remoteData.questions,
  freshQuestion: store.remoteData.freshQuestion,
}))(AppModal)
