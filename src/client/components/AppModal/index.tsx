import React from 'react'
import { connect, useDispatch } from 'react-redux'

import { Dialog, Toolbar, IconButton, Typography, Slide } from '@material-ui/core'
import { createStyles, makeStyles, Theme } from '@material-ui/core/styles'
import { TransitionProps } from '@material-ui/core/transitions'
import CloseIcon from '@material-ui/icons/Close'

import { Question } from 'client/components'
import { setAppModalQuestionId } from 'client/store/actions'
import { TStore, TQuestionModel } from 'utils/index'

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    root: {
      maxWidth: '500px',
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
  questions: Array<TQuestionModel>
  freshQuestion: TQuestionModel
}

const AppModal = ({ appModalQuestionId, questions, freshQuestion }) => {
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
    <div>
      <Dialog
        className={classes.root}
        open={Boolean(appModalQuestionId)}
        onClose={onClose}
        TransitionComponent={Transition}
        fullScreen
      >
        <Toolbar>
          <Typography variant="h6" className={classes.title} />
          <IconButton edge="start" color="inherit" onClick={onClose} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Toolbar>
        <Question inputData={inputData} />
      </Dialog>
    </div>
  )
}

export default connect((store: TStore) => ({
  appModalQuestionId: store.app.appModalQuestionId,
  questions: store.remoteData.questions,
  freshQuestion: store.remoteData.freshQuestion,
}))(AppModal)
