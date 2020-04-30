import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { Dialog, Slide } from '@material-ui/core'
import { createStyles, makeStyles, Theme } from '@material-ui/core/styles'
import { TransitionProps } from '@material-ui/core/transitions'

import { Question } from 'client/components'
import { setAppModalQuestionId } from 'client/store/actions'
import { TStore, TQuestionModel } from 'utils/index'

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {},
    paper: {
      overflowY: 'scroll',
    },
    title: {
      marginLeft: theme.spacing(2),
      flex: 1,
    },
  })
)

const Transition = React.forwardRef(function Transition(
  props: TransitionProps & { children?: React.ReactElement },
  ref: React.Ref<unknown>
) {
  return <Slide direction="left" style={{ position: 'fixed', right: 0 }} ref={ref} {...props} />
})

type TProps = {
  appModalQuestionId: string
  questions: { data: Array<TQuestionModel> }
  freshQuestion: TQuestionModel
}

const AppModal = ({ appModalQuestionId, questions, freshQuestion }: TProps) => {
  //
  const classes = useStyles()
  const dispatch = useDispatch()

  const onClose = () => dispatch(setAppModalQuestionId(null))

  let inputData

  if (questions?.data?.length > 0) {
    inputData = questions.data.find(item => item._id === appModalQuestionId)
  } else if (freshQuestion && freshQuestion._id === appModalQuestionId) {
    inputData = freshQuestion
  }

  if (!inputData) return null

  return (
    <Dialog
      className={classes.root}
      PaperProps={{
        classes: {
          root: classes.paper,
        },
      }}
      open={Boolean(appModalQuestionId)}
      onClose={onClose}
      TransitionComponent={Transition}
      fullScreen
    >
      <div style={{ width: '500px', maxWidth: '100%' }}>
        <Question inputData={inputData} />
      </div>
    </Dialog>
  )
}

export default connect((store: TStore) => ({
  appModalQuestionId: store.app.appModalQuestionId,
  questions: store.remoteData.questions,
  freshQuestion: store.remoteData.freshQuestion,
}))(AppModal)
