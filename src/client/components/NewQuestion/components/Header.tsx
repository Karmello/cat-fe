import React from 'react'

import { Typography, CardHeader, Avatar, IconButton } from '@material-ui/core'
import MoreVertIcon from '@material-ui/icons/MoreVert'

import dict from './../dictionary'
import useStyles from './../styles'

type T_Props = {
  preview?: boolean
}

const Header = ({ preview }: T_Props) => {
  //
  const classes = useStyles()

  return (
    <CardHeader
      avatar={
        <Avatar aria-label="recipe" className={classes.avatar}>
          {dict.header.avatar}
        </Avatar>
      }
      action={
        <IconButton aria-label="settings">
          <MoreVertIcon />
        </IconButton>
      }
      title={
        <Typography variant="h4">{dict.header.title[preview ? 'preview' : 'standard']}</Typography>
      }
      subheader={<Typography variant="subtitle1">{dict.header.subheader}</Typography>}
    />
  )
}

export default Header
