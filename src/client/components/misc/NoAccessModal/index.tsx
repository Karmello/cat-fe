import React from 'react'

import { Box, Typography, Dialog, DialogContent, Grow } from '@material-ui/core'
import { TransitionProps } from '@material-ui/core/transitions'
import { fade } from '@material-ui/core/styles/colorManipulator'

import { MODAL_TRANSITION_DURATION, WHITE } from 'utils/index'
import dict from './dictionary'

const Transition = React.forwardRef(
  (props: TransitionProps & { children?: React.ReactElement }, ref: React.Ref<unknown>) => {
    return <Grow ref={ref} {...props} />
  }
)

const NoAccessModal = ({ isOpen, doClose }) => (
  <Dialog
    open={isOpen}
    onClose={doClose}
    TransitionComponent={Transition}
    transitionDuration={MODAL_TRANSITION_DURATION}
    maxWidth="lg"
    disableScrollLock
    PaperProps={{
      style: {
        backgroundColor: fade(WHITE, 0.9),
      },
    }}
  >
    <DialogContent style={{ overflowY: 'scroll' }}>
      <Box
        mb={5}
        mt={4}
        ml={2}
        mr={2}
        style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}
      >
        <Typography variant="h6" color="error">
          {dict.message}
        </Typography>
      </Box>
    </DialogContent>
  </Dialog>
)

export default NoAccessModal
