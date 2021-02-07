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
  <Grid>
    <Grid.Row columns={2}>
      <Grid.Column verticalAlign="middle">
        <Header as="h3">
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <div>
              <UserAvatar customUserId={props.inputData.userId} size="S" />
            </div>
            {props.no && (
              <div style={{ textDecoration: 'underline', marginLeft: '15px' }}>#{props.no}</div>
            )}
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
      <Grid.Column verticalAlign="middle">
        <Button.Group floated="right">
          {props.showQuickNavigation && (
            <div style={{ marginRight: '7px' }}>
              <Button.Group>
                <Button icon="left chevron" onClick={props.onNavPrevClick} />
                <Button icon="right chevron" onClick={props.onNavNextClick} />
              </Button.Group>
            </div>
          )}
        </Button.Group>
      </Grid.Column>
    </Grid.Row>
  </Grid>
)

export default View
