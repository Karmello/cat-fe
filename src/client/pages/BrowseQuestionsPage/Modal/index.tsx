import React from 'react'
import { createStyles, makeStyles, Theme } from '@material-ui/core/styles'
import Dialog from '@material-ui/core/Dialog'
import Toolbar from '@material-ui/core/Toolbar'
import IconButton from '@material-ui/core/IconButton'
import Typography from '@material-ui/core/Typography'
import CloseIcon from '@material-ui/icons/Close'
import Slide from '@material-ui/core/Slide'
import { TransitionProps } from '@material-ui/core/transitions'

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
  return (
    <Slide
      timeout={200}
      direction="left"
      style={{ position: 'fixed', right: 0 }}
      ref={ref}
      {...props}
    />
  )
})

const Modal = ({ isOpen, onClose, children }) => {
  //
  const classes = useStyles()

  return (
    <div>
      <Dialog
        className={classes.root}
        open={isOpen}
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
        {children}
      </Dialog>
    </div>
  )
}

export default Modal
