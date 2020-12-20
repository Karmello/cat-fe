import React from 'react'
import { Form, Button, Header, Modal, Icon, Loader, Segment, Divider } from 'semantic-ui-react'

import dict from 'client/components/dictionary'

export default ({
  showDeleteModal,
  makingRequest,
  onModalClose,
  onModalAcceptClick,
  onModalCancelClick,
}) => (
  <Modal size="tiny" open={showDeleteModal} onClose={onModalClose}>
    <Header icon={<Icon name="remove circle" color="red" />} content={dict.warning} />
    <Modal.Content>
      {dict.deleteQuestionWarning}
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
        <Button disabled={makingRequest} content={dict.back} onClick={onModalCancelClick} />
        <Button
          disabled={makingRequest}
          content={dict.delete}
          onClick={onModalAcceptClick}
          color="red"
        />
      </Button.Group>
    </Modal.Actions>
  </Modal>
)
