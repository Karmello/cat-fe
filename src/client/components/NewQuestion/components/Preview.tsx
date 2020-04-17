import React from 'react'

import { Card, CardActions, ButtonGroup, Button } from '@material-ui/core'

import dict from './../dictionary'
import useStyles from './../styles'
import Header from './Header'

type T_Props = {
  onBackButtonClick: () => void
}

const Preview = ({ onBackButtonClick }: T_Props) => {
  //
  const classes = useStyles()

  return (
    <div className={classes.root}>
      <Card>
        <Header preview />
        <CardActions>
          <ButtonGroup color="primary" fullWidth>
            <Button onClick={onBackButtonClick} variant="outlined">
              {dict.buttonGroup.back}
            </Button>
            <Button variant="contained">{dict.buttonGroup.submit}</Button>
          </ButtonGroup>
        </CardActions>
      </Card>
    </div>
  )
}

export default Preview
