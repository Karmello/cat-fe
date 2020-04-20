import React, { ReactNode } from 'react'

import {
  Paper,
  Grid,
  Card,
  CardHeader,
  CardContent,
  CardActions,
  Avatar,
  Typography,
} from '@material-ui/core'

import { NEW_QUESTION_PAPER_ELEVATION } from 'utils/index'
import useStyles from './../../styles'
import dict from './../../dictionary'

type T_Props = {
  children: ReactNode
  title: string
  subheader: string
}

const Layout = ({ children, title, subheader }: T_Props) => {
  //
  const classes = useStyles()

  const cardContent = children[0].props.children
  const cardActions = children[1].props.children

  return (
    <div className={classes.root}>
      <Card>
        <CardHeader
          avatar={
            <Avatar aria-label="recipe" className={classes.avatar}>
              {dict.header.avatar}
            </Avatar>
          }
          title={<Typography variant="h5">{title}</Typography>}
          subheader={subheader}
        />
        <CardContent>
          <Grid container direction="column" justify="flex-start" alignItems="stretch">
            {cardContent.map((child, i) => (
              <Grid item key={i}>
                <Paper className={classes.paper} elevation={NEW_QUESTION_PAPER_ELEVATION}>
                  {child}
                </Paper>
              </Grid>
            ))}
          </Grid>
        </CardContent>
        <CardActions>{cardActions}</CardActions>
      </Card>
    </div>
  )
}

export default Layout
