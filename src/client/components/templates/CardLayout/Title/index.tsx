import React from 'react'
import { Typography, IconButton } from '@material-ui/core'
import { Close } from '@material-ui/icons'

const Title = ({ title, closeAppModal }) => (
  <div style={{ display: 'flex', alignItems: 'center' }}>
    <div style={{ flex: 1 }}>
      <Typography variant="h5">{title}</Typography>
    </div>
    {closeAppModal && (
      <div>
        <IconButton edge="start" color="inherit" onClick={closeAppModal} aria-label="close">
          <Close />
        </IconButton>
      </div>
    )}
  </div>
)

export default Title
