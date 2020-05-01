import React, { ReactNode } from 'react'
import CloseIcon from '@material-ui/icons/Close'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  Box,
  Divider,
  IconButton,
  Typography,
} from '@material-ui/core'

import useStyles from './../../styles'
import dict from './../../dictionary'

type TProps = {
  children: ReactNode
  title: string
  subheader: string
  closeAppModal?: () => void
}

const Layout = ({ children, title, subheader, closeAppModal }: TProps) => {
  //
  const classes = useStyles()

  const cardContent = children[0].props.children
  const cardActions = children[1].props.children

  return (
    <div className={classes.root}>
      <Card elevation={0}>
        <CardHeader
          avatar={
            <Avatar aria-label="recipe" className={classes.avatar}>
              {dict.header.avatar}
            </Avatar>
          }
          title={
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ flex: 1 }}>
                <Typography variant="h5">{title}</Typography>
              </div>
              {closeAppModal && (
                <div>
                  <IconButton
                    edge="start"
                    color="inherit"
                    onClick={closeAppModal}
                    aria-label="close"
                  >
                    <CloseIcon />
                  </IconButton>
                </div>
              )}
            </div>
          }
          subheader={subheader}
        />
        <Divider />
        <CardContent>
          <Grid container direction="column" justify="flex-start" alignItems="stretch">
            {cardContent.map((child, i) => (
              <div key={i}>
                <Grid item>{child}</Grid>
                <Box component="span" display="block" p={2} />
              </div>
            ))}
          </Grid>
        </CardContent>
        <Divider />
        <Box component="span" display="block" p={1} />
        <CardActions>{cardActions}</CardActions>
      </Card>
    </div>
  )
}

export default Layout
