import React, { ReactNode } from 'react'

import {
  Grid,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  Typography,
  Box,
  Divider,
} from '@material-ui/core'

import useStyles from './../../styles'
import dict from './../../dictionary'

type TProps = {
  children: ReactNode
  title: string
  subheader: string
}

const Layout = ({ children, title, subheader }: TProps) => {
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
          title={<Typography variant="h5">{title}</Typography>}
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
