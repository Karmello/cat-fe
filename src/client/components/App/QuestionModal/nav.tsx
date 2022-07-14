import React from 'react'
import { Button, Grid } from 'semantic-ui-react'

import { useStoreData } from 'client/hooks'

type TProps = {
  no: number
}

const Nav = ({ no }: TProps) => {
  //
  const {
    remoteData: { questions },
  } = useStoreData()

  if (questions.count <= 1) return null

  const onNavPrevClick = () => {
    // resetForm()
    // onNavigate(Direction.Prev)
  }

  const onNavNextClick = () => {
    // resetForm()
    // onNavigate(Direction.Next)
  }

  return (
    <Grid.Column verticalAlign="middle">
      <Button.Group>
        <Button icon="left chevron" onClick={onNavPrevClick} />
        <Button.Or text={no} />
        <Button icon="right chevron" onClick={onNavNextClick} />
      </Button.Group>
    </Grid.Column>
  )
}

export default Nav
