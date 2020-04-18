import React from 'react'

import { Typography, CardHeader, Avatar } from '@material-ui/core'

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
      title={
        <Typography variant="h5">{dict.header.title[preview ? 'preview' : 'standard']}</Typography>
      }
      subheader={dict.header.subheader}
    />
  )
}

export default Header
