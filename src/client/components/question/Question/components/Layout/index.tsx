import React, { ReactNode } from 'react'
import CloseIcon from '@material-ui/icons/Close'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Box,
  Divider,
  IconButton,
  Typography,
} from '@material-ui/core'

import { QuestionAvatar } from 'client/components'
import Title from './Title'
import useStyles from './../../styles'

type TProps = {
  children: ReactNode
  title: string
  subheader: string
  closeAppModal?: () => void
  stretch?: boolean
}

const Layout = ({ children, title, subheader, closeAppModal, stretch }: TProps) => {
  //
  const classes = useStyles()

  const cardContent = children[0].props.children
  const cardActions = children[1].props.children

  return (
    <div className={classes.root}>
      <Card elevation={0} style={{ width: stretch ? '100%' : 'initial' }}>
        <CardHeader
          avatar={<QuestionAvatar />}
          title={<Title title={title} closeAppModal={closeAppModal} />}
          subheader={subheader}
        />
        <Divider />
        <CardContent>{cardContent}</CardContent>
        <Divider />
        <Box component="span" display="block" p={1} />
        <CardActions>{cardActions}</CardActions>
      </Card>
    </div>
  )
}

export default Layout
