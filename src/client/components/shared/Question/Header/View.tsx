import React from 'react'
import { connect } from 'react-redux'
import { Button, Header, Dropdown, Grid, Icon } from 'semantic-ui-react'

import { IQuestion } from 'shared/utils/index'
import { APP_ICONS, TStore, TRemoteData } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import dict from 'dictionary/index'

type TProps = {
  remoteData: TRemoteData
  currentQuestionId: string
  inputData: IQuestion
  no?: number
  showQuickNavigation: boolean
  makingRequest: boolean
  deletable: boolean
  watchable: boolean
  reportable: boolean
  onDropdownShareClick: (id: string) => void
  onDropdownDeleteClick: () => void
  onDropdownReportClick: () => void
  onDropdownWatchClick: () => void
  onNavPrevClick?: () => void
  onNavNextClick?: () => void
  closeAppModal?: () => void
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
          <div style={{ height: '38px' }}>
            <Dropdown
              button
              icon="dropdown"
              text={dict.modals.question.header.dropdown.label}
              pointing="top right"
              loading={props.makingRequest}
              disabled={props.makingRequest}
            >
              <Dropdown.Menu>
                <Dropdown.Item onClick={() => props.onDropdownShareClick(props.inputData._id)}>
                  <Icon {...APP_ICONS.share} />
                  <b style={{ position: 'relative', left: '-5px' }}>
                    {dict.modals.question.header.dropdown.items.share}
                  </b>
                </Dropdown.Item>
                {props.watchable && (
                  <Dropdown.Item onClick={props.onDropdownWatchClick}>
                    <Icon {...APP_ICONS.watched} />
                    <b style={{ position: 'relative', left: '-5px' }}>
                      {props.inputData.watched
                        ? dict.modals.question.header.dropdown.items.unwatch
                        : dict.modals.question.header.dropdown.items.watch}
                    </b>
                  </Dropdown.Item>
                )}
                {props.reportable && (
                  <Dropdown.Item onClick={props.onDropdownReportClick}>
                    <Icon {...APP_ICONS.ban} />
                    <b style={{ position: 'relative', left: '-5px' }}>
                      {dict.modals.question.header.dropdown.items.report}
                    </b>
                  </Dropdown.Item>
                )}
                {props.deletable && (
                  <Dropdown.Item onClick={props.onDropdownDeleteClick}>
                    <Icon {...APP_ICONS.delete} />
                    <b style={{ position: 'relative', left: '-5px' }}>
                      {dict.modals.question.header.dropdown.items.delete}
                    </b>
                  </Dropdown.Item>
                )}
                {props.closeAppModal && (
                  <Dropdown.Item onClick={props.closeAppModal}>
                    <Icon {...APP_ICONS.back} />
                    <b style={{ position: 'relative', left: '-5px' }}>
                      {dict.modals.question.header.dropdown.items.back}
                    </b>
                  </Dropdown.Item>
                )}
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </Button.Group>
      </Grid.Column>
    </Grid.Row>
  </Grid>
)

export default connect((store: TStore) => ({
  remoteData: store.remoteData,
  currentQuestionId: store.app.currentQuestionId,
}))(View)
