import React from 'react'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import dict from 'dictionary/index'

export default ({
  showDeleteModal,
  makingRequest,
  onModalClose,
  onModalCancelClick,
  onDeleteConfirmClick,
}) => (
  <Modal size="tiny" open={showDeleteModal} onClose={onModalClose}>
    <Header
      icon={<Icon name="remove circle" color="red" />}
      content={dict.modals.deleteQuestion.header}
    />
    <Modal.Content>
      {dict.modals.deleteQuestion.description}
      {makingRequest && (
        /* istanbul ignore next */
        <Segment basic padded>
          <Divider hidden />
          <Form loading={true}>
            <Loader />
          </Form>
        </Segment>
      )}
    </Modal.Content>
    <Modal.Actions>
      <Button.Group>
        <Button
          disabled={makingRequest}
          content={dict.modals.buttons.back}
          onClick={onModalCancelClick}
        />
        <Button
          disabled={makingRequest}
          content={dict.modals.buttons.delete}
          onClick={onDeleteConfirmClick}
          color="red"
        />
      </Button.Group>
    </Modal.Actions>
  </Modal>
)
