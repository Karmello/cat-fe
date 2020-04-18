import React from 'react'

import { Typography, CardHeader, Avatar } from '@material-ui/core'

import dict from './../dictionary'
import useStyles from './../styles'

type T_Props = {
  title: string
  subheader: string
}

const Header = ({ title, subheader }: T_Props) => {
  //
  const classes = useStyles()

  return (
    <CardHeader
      avatar={
        <Avatar aria-label="recipe" className={classes.avatar}>
          {dict.header.avatar}
        </Avatar>
      }
      title={<Typography variant="h5">{title}</Typography>}
      subheader={subheader}
    />
  )
}

export default Header
