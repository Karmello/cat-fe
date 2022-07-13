import React from 'react'
import { Button, Grid } from 'semantic-ui-react'

import { useStoreData } from 'client/hooks'

type TProps = {
  no: number
  onNavPrevClick: () => void
  onNavNextClick: () => void
}

const QuestionNavigation = ({ no, onNavPrevClick, onNavNextClick }: TProps) => {
  //
  const {
    remoteData: { questions },
  } = useStoreData()

  if (questions.count <= 1) return null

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

export default QuestionNavigation
