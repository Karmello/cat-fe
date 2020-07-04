import React, { ReactNode } from 'react'
import { Card, CardHeader, CardContent, CardActions, Box, Divider } from '@material-ui/core'

import Title from './Title'
import useStyles from './styles'

type TProps = {
  children: ReactNode
  AvatarComponent?: ReactNode
  title?: string
  subheader?: string
  closeAppModal?: () => void
  stretch?: boolean
}

const FormLayout = ({
  children,
  AvatarComponent,
  title = '',
  subheader = '',
  closeAppModal,
  stretch,
}: TProps) => {
  //
  const classes = useStyles()

  const cardContent = children[0].props.children
  const cardActions = children[1].props.children

  return (
    <div className={classes.root}>
      <Card
        elevation={0}
        style={{ width: stretch ? '100%' : 'initial', backgroundColor: 'transparent' }}
      >
        <CardHeader
          avatar={AvatarComponent}
          title={<Title title={title} closeAppModal={closeAppModal} />}
          subheader={subheader}
        />
        <Divider />
        <Box component="span" display="block" p={1} />
        <CardContent>{cardContent}</CardContent>
        <Box component="span" display="block" p={2} />
        <Divider />
        <Box component="span" display="block" p={1} />
        <CardActions>{cardActions}</CardActions>
      </Card>
    </div>
  )
}

export default FormLayout
