import React from 'react'
import { Button, Header, Grid } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { TRemoteData } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'

type TProps = {
  remoteData: TRemoteData
  inputData: IQuestion
  no?: number
  showQuickNavigation: boolean
  onNavPrevClick?: () => void
  onNavNextClick?: () => void
}

const View = (props: TProps) => (
  <Grid columns={props.showQuickNavigation ? 2 : 1}>
    <Grid.Column verticalAlign="middle">
      <Header as="h3">
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <div>
            <UserAvatar customUserId={props.inputData.userId} size="S" />
          </div>
          <div>
            <QuestionStatusArea
              remoteData={props.remoteData}
              currentQuestionId={props.inputData._id}
              inputData={props.inputData}
            />
          </div>
        </div>
      </Header>
    </Grid.Column>
    {props.showQuickNavigation && (
      <Grid.Column verticalAlign="middle">
        <Button.Group floated="right">
          <Button icon="left chevron" onClick={props.onNavPrevClick} />
          <Button.Or text={props.no} />
          <Button icon="right chevron" onClick={props.onNavNextClick} />
        </Button.Group>
      </Grid.Column>
    )}
  </Grid>
)

export default View
