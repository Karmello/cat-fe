import React from 'react'
import { connect } from 'react-redux'
import { Button, Grid } from 'semantic-ui-react'

import { TStore, PageKey } from 'utils/index'

type TProps = {
  no?: number
  currentPageKey: PageKey
  questions: { count: number }
  onNavPrevClick: () => void
  onNavNextClick: () => void
}

const QuestionNavigation = ({
  no,
  currentPageKey,
  questions,
  onNavPrevClick,
  onNavNextClick,
}: TProps) => {
  //
  const showQuickNavigation = questions.count > 1 && currentPageKey === PageKey.BrowseQuestionsPage

  if (!showQuickNavigation) return null

  return (
    <Grid.Column verticalAlign="middle">
      <Button.Group floated="right">
        <Button icon="left chevron" onClick={onNavPrevClick} />
        <Button.Or text={no} />
        <Button icon="right chevron" onClick={onNavNextClick} />
      </Button.Group>
    </Grid.Column>
  )
}

export default connect((store: TStore) => ({
  currentPageKey: store.app.currentPageKey,
  questions: store.remoteData.questions,
}))(QuestionNavigation)
