import React from 'react'
import { Button, Header, Modal, Dropdown, Grid, Icon } from 'semantic-ui-react'

import { APP_ICONS } from 'utils/index'
import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import dict from 'dictionary/index'

export default ({
  inputData,
  remoteData,
  currentQuestionId,
  no,
  onNavPrevClick,
  onNavNextClick,
  onDropdownDeleteClick,
  onDropdownReportClick,
  closeAppModal,
  onWatchClick,
  makingRequest,
  showQuickNavigation,
  deletable,
  watchable,
  reportable,
}) => (
  <Modal.Header>
    <Grid>
      <Grid.Row columns={2}>
        <Grid.Column verticalAlign="middle">
          <Header as="h3">
            <div style={{ display: 'flex', alignItems: 'center' }}>
              <div style={{ marginRight: '15px' }}>
                <UserAvatar customUserId={inputData.userId} size="S" />
              </div>
              <div style={{ textDecoration: 'underline' }}>
                {no ? `#${no}` : dict.modals.question.header.title.newQuestion}
              </div>
              <div>
                <QuestionStatusArea
                  remoteData={remoteData}
                  currentQuestionId={currentQuestionId}
                  inputData={inputData}
                />
              </div>
            </div>
          </Header>
        </Grid.Column>
        <Grid.Column verticalAlign="middle">
          <Button.Group floated="right">
            {showQuickNavigation && (
              <div style={{ marginRight: '7px' }}>
                <Button.Group>
                  <Button icon="left chevron" onClick={onNavPrevClick} />
                  <Button icon="right chevron" onClick={onNavNextClick} />
                </Button.Group>
              </div>
            )}
            <div style={{ height: '26px' }}>
              <Dropdown
                button
                icon="dropdown"
                text={dict.modals.question.header.dropdown.label}
                pointing="top right"
                loading={makingRequest}
                disabled={makingRequest}
              >
                <Dropdown.Menu>
                  <Dropdown.Item>
                    <Icon {...APP_ICONS.share} />
                    <b style={{ position: 'relative', left: '-5px' }}>
                      {dict.modals.question.header.dropdown.items.share}
                    </b>
                  </Dropdown.Item>
                  {watchable && (
                    <Dropdown.Item onClick={onWatchClick}>
                      <Icon {...APP_ICONS.watched} />
                      <b style={{ position: 'relative', left: '-5px' }}>
                        {inputData.watched
                          ? dict.modals.question.header.dropdown.items.unwatch
                          : dict.modals.question.header.dropdown.items.watch}
                      </b>
                    </Dropdown.Item>
                  )}
                  {reportable && (
                    <Dropdown.Item onClick={onDropdownReportClick}>
                      <Icon {...APP_ICONS.ban} />
                      <b style={{ position: 'relative', left: '-5px' }}>
                        {dict.modals.question.header.dropdown.items.report}
                      </b>
                    </Dropdown.Item>
                  )}
                  {deletable && (
                    <Dropdown.Item onClick={onDropdownDeleteClick}>
                      <Icon {...APP_ICONS.delete} />
                      <b style={{ position: 'relative', left: '-5px' }}>
                        {dict.modals.question.header.dropdown.items.delete}
                      </b>
                    </Dropdown.Item>
                  )}
                  <Dropdown.Item onClick={closeAppModal}>
                    <Icon {...APP_ICONS.back} />
                    <b style={{ position: 'relative', left: '-5px' }}>
                      {dict.modals.question.header.dropdown.items.back}
                    </b>
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </Button.Group>
        </Grid.Column>
      </Grid.Row>
    </Grid>
  </Modal.Header>
)
