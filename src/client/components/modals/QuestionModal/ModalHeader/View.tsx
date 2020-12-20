import React from 'react'
import { Button, Header, Modal, Dropdown, Grid, Icon } from 'semantic-ui-react'

import { UserAvatar, QuestionStatusArea } from 'client/components/index'
import dict from 'client/components/dictionary'

export default ({
  inputData,
  no,
  onNavPrevClick,
  onNavNextClick,
  onDropdownDeleteClick,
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
              <div
                style={{
                  marginRight: '15px',
                  textDecoration: 'underline',
                }}
              >
                {no ? `#${no}` : dict.justAsked}
                <QuestionStatusArea inputData={inputData} />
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
                text="Options"
                pointing="top right"
                loading={makingRequest}
                disabled={makingRequest}
              >
                <Dropdown.Menu>
                  <Dropdown.Item onClick={() => {}}>
                    <Icon name="share square" color="blue" />
                    <b style={{ position: 'relative', left: '-5px' }}>{dict.share}</b>
                  </Dropdown.Item>
                  {watchable && (
                    <Dropdown.Item onClick={onWatchClick}>
                      <Icon name="favorite" color="yellow" />
                      <b style={{ position: 'relative', left: '-5px' }}>
                        {inputData.watched ? dict.unwatch : dict.watch}
                      </b>
                    </Dropdown.Item>
                  )}
                  {reportable && (
                    <Dropdown.Item onClick={() => {}}>
                      <Icon name="ban" color="red" />
                      <b style={{ position: 'relative', left: '-5px' }}>{dict.report}</b>
                    </Dropdown.Item>
                  )}
                  {deletable && (
                    <Dropdown.Item onClick={onDropdownDeleteClick}>
                      <Icon name="remove circle" color="red" />
                      <b style={{ position: 'relative', left: '-5px' }}>{dict.delete}</b>
                    </Dropdown.Item>
                  )}
                  <Dropdown.Item onClick={closeAppModal}>
                    <Icon name="step backward" color="green" />
                    <b style={{ position: 'relative', left: '-5px' }}>{dict.back}</b>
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
