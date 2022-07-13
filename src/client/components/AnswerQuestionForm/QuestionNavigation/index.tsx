import React from 'react'
import { connect } from 'react-redux'
import { Button, Grid } from 'semantic-ui-react'

import { TStore } from 'utils/index'

type TProps = {
  no: number
  onNavPrevClick: () => void
  onNavNextClick: () => void
  questions: { count: number }
}

const QuestionNavigation = ({ no, questions, onNavPrevClick, onNavNextClick }: TProps) => {
  //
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

export default connect((store: TStore) => ({
  questions: store.remoteData.questions,
}))(QuestionNavigation)
